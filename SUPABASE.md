# 🗄️ Conectar Casa Pampa con Supabase

Esta guía deja el sitio conectado a tu base de datos de Supabase. No hace falta instalar nada ni cambiar el hosting: sigue siendo un sitio estático en GitHub Pages.

## Qué se guarda en Supabase

| Tabla | Uso en el sitio | Quién puede leerla |
|---|---|---|
| `products` | Catálogo de perfumes (nombre, precio, stock, notas, colores, etc.) | Todos (público) |
| `reviews` | Reseñas de clientes (solo las publicadas) | Todos (público) |
| `subscribers` | Emails del newsletter | Nadie desde el sitio |
| `orders` | Pedidos del carrito | Nadie desde el sitio |

La página usa la **anon key**, que es pública por diseño. Lo que protege los datos son las políticas **RLS** incluidas en `supabase/schema.sql`.

---

## Paso 1 · Encontrar las credenciales

1. Entrá a <https://supabase.com/dashboard> e iniciá sesión.
2. Elegí tu proyecto.
3. Abrí **Project Settings** (el engranaje ⚙️, abajo a la izquierda).
4. Entrá a **API** (en algunos paneles aparece como **Data API** o **API Keys**).
5. Copiá estos dos valores:
   - **Project URL** → algo como `https://abcdefghijkl.supabase.co`
   - **anon public** (en el panel nuevo se llama **Publishable key**, empieza con `sb_publishable_…`)

> ⚠️ **No uses** la key `service_role` ni la **Secret key**. Esa clave salta todas las reglas de seguridad y nunca debe estar en un sitio público.

---

## Paso 2 · Pegar las credenciales en el proyecto

Abrí el archivo `supabase-config.js` y reemplazá los valores de ejemplo:

```js
window.CASAPAMPA_SUPABASE = {
  url: 'https://abcdefghijkl.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
};
```

Guardá el archivo. Mientras sigan los textos `TU-PROYECTO` / `TU-ANON-KEY`, el sitio funciona con los datos de demostración que están en `script.js`.

---

## Paso 3 · Crear las tablas y cargar los datos

> Si ya ejecutaste una versión anterior del SQL: volvé a ejecutar `supabase/schema.sql` completo. Agrega la columna `stock` (máx. 300), las columnas de pago en `orders` y la función segura `place_order` que descuenta stock al confirmar una compra. No borra tus datos.

1. En Supabase, abrí **SQL Editor** en el menú lateral.
2. Tocá **New query**.
3. Abrí el archivo `supabase/schema.sql` de este proyecto, copiá **todo** su contenido y pegalo en el editor.
4. Tocá **Run** (o `Ctrl + Enter`).

Eso crea las 4 tablas, activa RLS, configura los permisos y carga:

- Los 9 perfumes del catálogo (cada uno con stock inicial 300).
- Las 3 reseñas que ya estaban en el sitio.

Es seguro volver a ejecutarlo: no duplica filas ni pisa cambios que hagas después de la primera carga.

### Verificar que salió bien

En **Table Editor** tenés que ver:

- `products` con 9 filas.
- `reviews` con 3 filas.
- `subscribers` y `orders` vacías.

Y en cada tabla, junto al nombre, el ícono de RLS activo (un candado).

---

## Paso 4 · Probarlo en local

El sitio es estático, pero conviene abrirlo con un servidor local (no con doble clic):

```bash
# desde la carpeta del proyecto
python -m http.server 8000
```

Entrá a <http://localhost:8000> y probá:

1. **Catálogo:** en DevTools → Network deberías ver una llamada a `/rest/v1/products`. Si cambiás un precio en Supabase y recargás, el cambio aparece.
2. **Newsletter:** suscribite con un mail de prueba y verificá la fila nueva en `subscribers`.
3. **Pedido:** agregá un perfume, elegí envío, tocá *Finalizar compra*, completá los datos y confirmá. Debería aparecer el código `CP-…` y una fila nueva en `orders`.
4. **Reseñas:** si publicás una reseña nueva (`published = true`), aparece en la sección “Cartas que nos llegan”.

Si algo falla, mirá la consola del navegador (F12 → Console) y la sección [Problemas frecuentes](#problemas-frecuentes).

---

## Paso 5 · Publicar los cambios en GitHub Pages

Esta carpeta local no es un repositorio Git. Tenés dos caminos:

### Opción A · Subir desde la terminal (recomendada)

```bash
# dentro de la carpeta del proyecto
git init
git remote add origin https://github.com/rivaroliramiro08/Sitio-web.git
git fetch origin
git branch -M main
git reset --mixed origin/main

# revisá qué archivos cambiaron
git status

git add -A
git commit -m "Conectar el sitio con Supabase"
git push -u origin main
```

`git reset --mixed` no toca tus archivos: solo empareja el historial con el repo de GitHub para que el primer commit sea limpio.

### Opción B · Subir desde la web de GitHub

1. Entrá al repo y tocá **Add file → Upload files**.
2. Subí `supabase/schema.sql`, `supabase-config.js`, `index.html`, `script.js`, `styles.css`, `README.md` y `SUPABASE.md`.
3. Confirmá el commit.
4. Esperá 1–2 minutos a que GitHub Pages vuelva a publicar.

> GitHub Pages publica automáticamente desde la rama `main`. No hace falta configurar nada más.

---

## Cómo administrar el sitio desde ahora

Todo se hace desde **Table Editor** en Supabase, sin tocar código.

### Agregar o editar un perfume (y stock)

En la tabla `products` podés cambiar precio, nombre, fotos y también el **stock** en cualquier momento:

| Columna | Qué poner |
|---|---|
| `id` | Identificador único sin espacios, ej. `nuevo-perfume` |
| `name` | Nombre visible, ej. `Nuevo Perfume` |
| `label` | Nombre en la etiqueta de la botella. Podés usar `<br>` para cortar línea |
| `family` | Familia olfativa, ej. `Floral verde` |
| `category` | Una de: `citricos`, `florales`, `amaderados`, `intensos` |
| `price` | Precio en pesos, sin puntos ni símbolos (ej. `68000`) |
| `ml` | Mililitros (ej. `50`) |
| `conc` | `Eau de Parfum` o `Extrait de Parfum` |
| `notes` | Array de 3 textos, ej. `{"Bergamota","Jazmín","Vetiver"}` |
| `description` | Texto de la ficha |
| `badge` | Etiqueta opcional (`Más vendido`, `Nuevo`, etc.) o vacío |
| `badge_gold` | `true` si la etiqueta va en dorado |
| `image` | Ruta o URL de la foto. Vacío = botella ilustrada en CSS |
| `palette` | Colores de la botella: `{"a":"#b9c78e","b":"#5a6a3d","cap":"#39412a","bg":"#e9ead9","glow":"#d9dfb9"}` |
| `stock` | **Cantidad disponible** (0 a 300). Ej: `300`. Poné `0` para marcarlo como sin stock |
| `active` | `true` para mostrarlo, `false` para ocultarlo |
| `sort_order` | Orden en la grilla (menor primero) |

Para usar una foto propia: guardala en `assets/` y poné `assets/mi-foto.jpg` en `image`.

### Reseñas

Agregá filas en `reviews`. `published` controla si se ve o no. `initials` es lo que aparece en el círculo (ej. `MR`).

### Pedidos y suscriptores

- `orders` guarda cada compra con su código, datos de contacto, envío y detalle de productos. **No se puede leer desde el sitio**, solo desde el panel de Supabase (o con la service key en un backend).
- `subscribers` guarda los emails. Podés exportarlos desde **Table Editor → Export → CSV**.
- El estado del pedido arranca en `pendiente`; cambialo a `pagado`, `enviado`, etc. cuando quieras.

---

## Login de administración (stock)

Agregué un panel **“Administrar tienda”** (link abajo en el footer) para que puedas cambiar el stock desde la web.

### Configuración (una sola vez)
1. Ejecutá el `supabase/schema.sql` actualizado (crea la tabla `admins` y los permisos).
2. En Supabase → **Authentication → Users → Add user** creá tu usuario (email + contraseña).
3. En Supabase → **SQL Editor** ejecutá (con tu email):

```sql
insert into public.admins (user_id, email)
select id, email from auth.users where email = 'TU-EMAIL@ejemplo.com'
on conflict (user_id) do nothing;
```

4. Entrá a la web, tocá **Administrar tienda**, iniciá sesión y cambiá el stock (0 a 300). Al guardar se actualiza en Supabase y se refleja en la tienda.

> Nota: por seguridad, solo los usuarios que estén en la tabla `admins` pueden modificar productos/stock.

## Problemas frecuentes

**“Falta conectar Supabase. Revisá supabase-config.js.”**
Todavía están los valores de ejemplo. Completá `url` y `anonKey` en `supabase-config.js`.

**Error 401 / “Invalid API key”**
Copiaste mal la key o usaste la `service_role`. Usá la **anon public** / **Publishable key** y la URL exacta del proyecto.

**`relation "public.products" does not exist`**
No se ejecutó `schema.sql` o falló a mitad de camino. Volvé a pegarlo completo en el SQL Editor y tocá Run.

**`new row violates row-level security policy`**
Faltan las políticas o los `grant`. Revisá que hayas ejecutado el archivo completo (sección 6).

**El catálogo sigue mostrando los 9 perfumes de ejemplo**
Puede ser caché del navegador: recargá con `Ctrl + F5`. También revisá que los productos tengan `active = true`.

**El newsletter dice “Ya estabas en la carta”**
El mail ya existe en `subscribers`. Es el comportamiento esperado (la columna `email` es única).

**No carga la librería de Supabase**
El sitio carga `@supabase/supabase-js` desde jsDelivr. Si tu red lo bloquea, el sitio sigue andando con los datos locales. Probá desde otra red o mirá DevTools → Network.

---

## Seguridad: lo que tenés que saber

- La **anon key es pública**. Está bien que viaje al navegador: así funcionan Supabase y GitHub Pages.
- Las políticas RLS son las que impiden que un visitante lea `orders` o `subscribers`, o que modifique el catálogo.
- **Nunca** pongas la `service_role` / Secret key en `supabase-config.js` ni en ningún archivo del sitio.
- Si algún día querés un panel de administración dentro del sitio, usá **Supabase Auth** y políticas basadas en el usuario autenticado. No abras `orders` al rol anónimo.
- Los formularios públicos pueden recibir spam. Si empieza a pasar, agregá un captcha (por ejemplo hCaptcha) o límites de tasa antes de insertar.
