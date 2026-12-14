-- ============================================================
--  CASA PAMPA · Esquema de base de datos (Supabase / PostgreSQL)
-- ------------------------------------------------------------
--  Cómo usarlo:
--    1. Entrá a tu proyecto en https://supabase.com
--    2. Menú lateral → SQL Editor → "New query"
--    3. Pegá TODO este archivo y tocá "Run"
--
--  Es seguro ejecutarlo más de una vez: no duplica datos ni
--  pisa los cambios que hagas después desde el panel.
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- 1. Catálogo de perfumes
-- ------------------------------------------------------------
create table if not exists public.products (
  id          text primary key,
  name        text not null,
  label       text not null,
  family      text not null,
  category    text not null check (category in ('citricos', 'florales', 'amaderados', 'intensos')),
  price       integer not null check (price >= 0),
  ml          integer not null default 50 check (ml > 0),
  conc        text not null default 'Eau de Parfum',
  notes       text[] not null default '{}',
  description text not null default '',
  badge       text,
  badge_gold  boolean not null default false,
  image       text,
  palette     jsonb not null default '{}'::jsonb,
  stock       integer not null default 300 check (stock >= 0 and stock <= 300),
  active      boolean not null default true,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now()
);

-- Si la tabla ya existía (versión anterior), agregamos stock.
alter table public.products
  add column if not exists stock integer not null default 300;
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'products_stock_range'
  ) then
    alter table public.products
      add constraint products_stock_range check (stock >= 0 and stock <= 300);
  end if;
end $$;

-- ------------------------------------------------------------
-- 2. Reseñas de clientes
-- ------------------------------------------------------------
create table if not exists public.reviews (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  initials   text,
  location   text,
  product    text,
  body       text not null,
  rating     smallint not null default 5 check (rating between 1 and 5),
  published  boolean not null default true,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 3. Suscriptores del newsletter
-- ------------------------------------------------------------
create table if not exists public.subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique check (email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 4. Pedidos del carrito
-- ------------------------------------------------------------
create table if not exists public.orders (
  id              uuid primary key default gen_random_uuid(),
  code            text not null unique,
  customer_name   text not null,
  email           text not null,
  phone           text,
  province        text,
  city            text,
  address         text,
  zip             text,
  shipping_method text not null,
  shipping_label  text,
  subtotal        integer not null check (subtotal >= 0),
  shipping_cost   integer not null default 0 check (shipping_cost >= 0),
  total           integer not null check (total >= 0),
  items           jsonb not null default '[]'::jsonb,
  payment_method  text not null default 'mercadopago',
  payment_status  text not null default 'pendiente',
  status          text not null default 'pendiente',
  notes           text,
  created_at      timestamptz not null default now()
);

-- Si la tabla ya existía (versión anterior), agregamos columnas de pago.
alter table public.orders add column if not exists payment_method text not null default 'mercadopago';
alter table public.orders add column if not exists payment_status text not null default 'pendiente';

-- ------------------------------------------------------------
-- 5. Índices
-- ------------------------------------------------------------
create index if not exists products_active_idx  on public.products (active, sort_order);
create index if not exists reviews_published_idx on public.reviews (published, created_at desc);
create index if not exists orders_created_idx    on public.orders (created_at desc);

-- ------------------------------------------------------------
-- 6. Seguridad a nivel de fila (RLS)
--    La "anon key" viaja en el navegador, por eso es pública.
--    RLS es lo que impide que alguien lea pedidos o emails.
-- ------------------------------------------------------------
alter table public.products    enable row level security;
alter table public.reviews     enable row level security;
alter table public.subscribers enable row level security;
alter table public.orders      enable row level security;

-- Catálogo: cualquiera puede leerlo.
drop policy if exists "products_public_read" on public.products;
create policy "products_public_read" on public.products
  for select using (true);

-- Reseñas: solo las publicadas se pueden leer.
drop policy if exists "reviews_public_read" on public.reviews;
create policy "reviews_public_read" on public.reviews
  for select using (published = true);

-- Newsletter: cualquiera puede suscribirse, nadie puede leer la lista.
drop policy if exists "subscribers_public_insert" on public.subscribers;
create policy "subscribers_public_insert" on public.subscribers
  for insert with check (true);

-- Pedidos: cualquiera puede crear uno, nadie puede leerlos desde el sitio.
drop policy if exists "orders_public_insert" on public.orders;
create policy "orders_public_insert" on public.orders
  for insert with check (true);

-- Permisos explícitos para el rol anónimo (visitantes del sitio).
grant select on public.products    to anon, authenticated;
grant select on public.reviews     to anon, authenticated;
grant insert on public.subscribers to anon, authenticated;
grant insert on public.orders      to anon, authenticated;

-- ------------------------------------------------------------
-- 6.b Función segura para registrar un pedido y descontar stock
--     Se ejecuta como "definer" para poder actualizar stock sin
--     abrir UPDATE al público. Valida stock y límite por producto.
-- ------------------------------------------------------------
create or replace function public.place_order(
  p_code            text,
  p_customer_name   text,
  p_email           text,
  p_phone           text,
  p_province        text,
  p_city            text,
  p_address         text,
  p_zip             text,
  p_shipping_method text,
  p_shipping_label  text,
  p_subtotal        integer,
  p_shipping_cost   integer,
  p_total           integer,
  p_items           jsonb,
  p_payment_method  text,
  p_payment_status  text default 'pendiente'
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_item jsonb;
  v_id text;
  v_qty integer;
  v_stock integer;
  v_name text;
  v_price integer;
  v_items jsonb := '[]'::jsonb;
  v_calc_subtotal integer := 0;
begin
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'El pedido no tiene productos.';
  end if;

  for v_item in select * from jsonb_array_elements(p_items)
  loop
    v_id := v_item->>'id';
    v_qty := coalesce((v_item->>'qty')::integer, 0);

    if v_id is null or v_qty < 1 or v_qty > 9 then
      raise exception 'Cantidad inválida para %.', coalesce(v_id, 'producto');
    end if;

    select name, price, stock
      into v_name, v_price, v_stock
      from public.products
     where id = v_id and active = true
     for update;

    if not found then
      raise exception 'El producto % no está disponible.', v_id;
    end if;

    if v_stock < v_qty then
      raise exception 'Sin stock suficiente de % (quedan %).', v_name, v_stock;
    end if;

    update public.products
       set stock = stock - v_qty
     where id = v_id;

    v_calc_subtotal := v_calc_subtotal + (v_price * v_qty);
    v_items := v_items || jsonb_build_array(jsonb_build_object(
      'id', v_id,
      'name', v_name,
      'qty', v_qty,
      'price', v_price,
      'subtotal', v_price * v_qty
    ));
  end loop;

  insert into public.orders (
    code, customer_name, email, phone, province, city, address, zip,
    shipping_method, shipping_label, subtotal, shipping_cost, total,
    items, payment_method, payment_status, status
  ) values (
    p_code, p_customer_name, p_email, p_phone, p_province, p_city, p_address, p_zip,
    p_shipping_method, p_shipping_label, v_calc_subtotal, p_shipping_cost, v_calc_subtotal + p_shipping_cost,
    v_items, p_payment_method, p_payment_status, 'pendiente'
  );

  return jsonb_build_object(
    'ok', true,
    'code', p_code,
    'subtotal', v_calc_subtotal,
    'shipping_cost', p_shipping_cost,
    'total', v_calc_subtotal + p_shipping_cost,
    'items', v_items
  );
end;
$$;

revoke all on function public.place_order(text,text,text,text,text,text,text,text,text,text,integer,integer,integer,jsonb,text,text) from public;
grant execute on function public.place_order(text,text,text,text,text,text,text,text,text,text,integer,integer,integer,jsonb,text,text) to anon, authenticated;

-- ------------------------------------------------------------
-- 9. Administración (login para gestionar stock)
-- ------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email   text,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

drop policy if exists "admins_read_own" on public.admins;
create policy "admins_read_own" on public.admins
  for select using (auth.uid() = user_id);

-- Solo administradores pueden actualizar productos (stock/precio/etc).
drop policy if exists "admins_update_products" on public.products;
create policy "admins_update_products" on public.products
  for update
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()))
  with check (exists (select 1 from public.admins a where a.user_id = auth.uid()));

grant select on public.admins to authenticated;
grant update (name, label, family, category, price, ml, conc, notes, description, badge, badge_gold, image, palette, stock, active, sort_order)
  on public.products to authenticated;

-- IMPORTANTE: después de crear tu usuario en Authentication > Users,
-- ejecutá esto (reemplazá el email):
-- insert into public.admins (user_id, email)
-- select id, email from auth.users where email = 'TU-EMAIL@ejemplo.com'
-- on conflict (user_id) do nothing;

-- ============================================================
-- 7. Datos iniciales del catálogo
--    Si volvés a ejecutar el archivo, no se sobrescribe nada.
--    Para editar precios/productos: Table Editor → products
-- ============================================================
insert into public.products
  (id, name, label, family, category, price, ml, conc, notes, description, badge, badge_gold, image, palette, stock, active, sort_order)
values
  ('pampa-humeda', 'Pampa Húmeda', 'Pampa<br>Húmeda', 'Floral verde', 'florales', 68000, 50, 'Eau de Parfum',
   array['Bergamota de Calabria', 'Jazmín del país', 'Vetiver'],
   $t$El campo después de la lluvia: tierra mojada, pasto alto y un jazmín que aparece recién al final. Fresca, limpia y un poco melancólica, como volver a un lugar que ya no existe igual.$t$,
   'Más vendido', false, null,
   '{"a":"#b9c78e","b":"#5a6a3d","cap":"#39412a","bg":"#e9ead9","glow":"#d9dfb9"}'::jsonb,
   300, true, 10),

  ('sal-del-plata', 'Sal del Plata', 'Sal del<br>Plata', 'Cítrico marino', 'citricos', 82000, 50, 'Eau de Parfum',
   array['Pomelo rosado', 'Sal marina', 'Musgo'],
   $t$Un cítrico salado para el verano de la costa. Abre con pomelo rosado, se moja en sal marina y termina en un fondo de musgo que queda pegado a la piel como el aire de la playa.$t$,
   null, false, null,
   '{"a":"#a8d5d8","b":"#4b7f8a","cap":"#223b40","bg":"#e0ecec","glow":"#c2e4e6"}'::jsonb,
   300, true, 20),

  ('noche-de-palermo', 'Noche de Palermo', 'Noche de<br>Palermo', 'Floral ambarado', 'florales', 96000, 50, 'Eau de Parfum',
   array['Jazmín nocturno', 'Ámbar', 'Vainilla'],
   $t$Jazmín nocturno, ámbar y un rastro de vainilla. La fragancia de volver caminando a las tres de la mañana, con la ciudad todavía despierta y el perfume de las plantas en la vereda.$t$,
   null, false, null,
   '{"a":"#d9a9b4","b":"#7a3d55","cap":"#3a1f2a","bg":"#f0e2e5","glow":"#e9c7d0"}'::jsonb,
   300, true, 30),

  ('palo-santo', 'Palo Santo', 'Palo<br>Santo', 'Amaderado ahumado', 'amaderados', 148000, 100, 'Eau de Parfum',
   array['Palo santo del Chaco', 'Cedro', 'Pimienta negra'],
   $t$Humo dulce y madera. Palo santo del Chaco, cedro y una pizca de pimienta negra. Abriga sin gritar: es el perfume que te ponés cuando querés que el día baje un cambio.$t$,
   'Favorito', false, null,
   '{"a":"#d7b184","b":"#7d5428","cap":"#422b12","bg":"#f0e6d6","glow":"#e8d3b5"}'::jsonb,
   300, true, 40),

  ('jazmin-criollo', 'Jazmín Criollo', 'Jazmín<br>Criollo', 'Floral blanco', 'florales', 118000, 100, 'Eau de Parfum',
   array['Jazmín del país', 'Neroli', 'Almizcle blanco'],
   $t$El jazmín del país en su versión más limpia: neroli, hoja de jazmín y almizcle blanco. Un floral que no empalaga y que se lleva igual de bien de día que a la noche.$t$,
   null, false, null,
   '{"a":"#e7e0a2","b":"#8f9a4b","cap":"#394019","bg":"#eef0dd","glow":"#e7ecc3"}'::jsonb,
   300, true, 50),

  ('cuero-humo', 'Cuero & Humo', 'Cuero<br>& Humo', 'Cuero especiado', 'intensos', 198000, 100, 'Extrait de Parfum',
   array['Cuero', 'Incienso', 'Tabaco'],
   $t$Cuero gastado, incienso y tabaco. Para noches largas y abrigos que guardan historias. Un extrait denso, oscuro y elegante, de esos que se quedan en el cuello de la camisa al día siguiente.$t$,
   null, false, null,
   '{"a":"#b08a6a","b":"#4b3429","cap":"#241812","bg":"#e8ddd4","glow":"#d9c4b6"}'::jsonb,
   300, true, 60),

  ('limon-serrano', 'Limón Serrano', 'Limón<br>Serrano', 'Cítrico aromático', 'citricos', 46000, 30, 'Eau de Parfum',
   array['Limón de Tucumán', 'Menta', 'Petit grain'],
   $t$Limón de Tucumán, menta y petit grain. Un chisperío de energía en 30 ml de bolsillo: para la mañana, para el viaje, para cuando necesitás empezar de nuevo a mitad del día.$t$,
   'Nuevo', false, null,
   '{"a":"#e8e08a","b":"#9aa52f","cap":"#3d4211","bg":"#f2f0d8","glow":"#eeedb7"}'::jsonb,
   300, true, 70),

  ('mburucuya', 'Mburucuyá', 'Mburu-<br>cuyá', 'Floral frutal', 'florales', 74000, 50, 'Eau de Parfum',
   array['Maracuyá', 'Jazmín', 'Almizcle'],
   $t$Maracuyá, jazmín y un fondo de almizcle. Frutal, luminoso y un poco salvaje, como la planta que trepa el alambrado en Misiones y se llena de flores cuando nadie mira.$t$,
   null, false, null,
   '{"a":"#e6c46f","b":"#a86c3c","cap":"#4b2b17","bg":"#f3e7d2","glow":"#efd9ae"}'::jsonb,
   300, true, 80),

  ('oro-de-salta', 'Oro de Salta', 'Oro de<br>Salta', 'Ambarado especiado', 'intensos', 480000, 100, 'Extrait de Parfum',
   array['Azafrán', 'Palo santo', 'Ámbar'],
   $t$Azafrán, palo santo y ámbar. Nuestra fragancia más concentrada, macerada nueve meses y numerada a mano: 120 frascos por año. Un perfume para guardar, no para usar todos los días.$t$,
   'Edición limitada', true, null,
   '{"a":"#eac47e","b":"#a66d22","cap":"#2e3423","bg":"#f2e6cd","glow":"#f0d7a2"}'::jsonb,
   300, true, 90)
on conflict (id) do nothing;

-- ============================================================
-- 8. Reseñas iniciales
-- ============================================================
insert into public.reviews (name, initials, location, product, body, rating)
select seed.name, seed.initials, seed.location, seed.product, seed.body, seed.rating
from (values
  ('Malena R.', 'MR', 'Palermo', 'Palo Santo',
   $t$Compré Palo Santo sin probarlo y me arrepentí de no haber llevado dos. Es la primera vez que un perfume me hace acordar a un lugar y no a otra persona.$t$, 5),
  ('Julián T.', 'JT', 'Córdoba', 'Jazmín Criollo',
   $t$Llegó en dos días a Córdoba, impecable. El frasco es hermoso y el jazmín dura todo el día. Se nota que no es un perfume armado con apuro.$t$, 5),
  ('Sofía B.', 'SB', 'Rosario', 'Sal del Plata',
   $t$Fui al showroom a probar y me quedé una hora charlando. Me llevé Sal del Plata para el verano y ya estoy esperando el invierno para el Cuero.$t$, 5)
) as seed(name, initials, location, product, body, rating)
where not exists (
  select 1 from public.reviews r where r.name = seed.name and r.body = seed.body
);
