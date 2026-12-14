# Casa Pampa — Perfumería de autor

Sitio de una marca argentina de perfumes de autor, hecho con HTML, CSS y JavaScript puro (sin frameworks ni dependencias).

## Cómo abrirlo

Podés abrir `index.html` directamente en el navegador. Para que el carrito, las fuentes y el SEO funcionen óptimo, conviene levantar un servidor local:

```bash
python -m http.server 8000
```

Después entrá a `http://localhost:8000`. Si no tenés Python, cualquier servidor estático sirve (por ejemplo la extensión Live Server de VS Code).

## Archivos

- `index.html` — estructura y contenido de todas las secciones.
- `styles.css` — diseño, paleta, tipografía, botellas ilustradas y responsive.
- `script.js` — catálogo, filtros, carrito, ficha de producto, envíos y animaciones.
- `assets/favicon.svg` — ícono del sitio.
- `robots.txt` — configuración para buscadores (útil al publicar el sitio).

## Cómo agregar tus fotos

Las botellas doradas, verdes y rosadas que se ven hoy son ilustraciones hechas en CSS. Cuando tengas las fotos:

1. Guardalas en la carpeta `assets/` (por ejemplo `assets/pampa-humeda.jpg`).
2. En `script.js`, buscá el producto dentro del array `PRODUCTS` y completá la propiedad `image`:

```js
{
  id: 'pampa-humeda',
  name: 'Pampa Húmeda',
  ...
  image: 'assets/pampa-humeda.jpg'
}
```

La foto reemplaza automáticamente a la botella en la tarjeta, el carrito y la ficha del producto. Para la foto principal del hero, en `index.html` buscá el comentario `FOTO HERO` y reemplazá el bloque `.hero__stage` por:

```html
<div class="hero__stage">
  <img class="hero__photo" src="assets/hero.jpg" alt="Oro de Salta, edición limitada">
</div>
```

> Para que esa foto se vea bien, agregá en `styles.css`:
> `.hero__photo { width: 100%; height: 100%; object-fit: cover; border-radius: 999px 999px 22px 22px; }`

## Cómo cambiar precios y textos

- **Precios:** en `script.js`, propiedad `price` de cada producto. Están en pesos argentinos, sin decimales.
- **Nombres, notas y descripciones:** en el mismo array `PRODUCTS`.
- **Costo de envío:** objeto `SHIPPING` (carrito) y `ZONES` (calculadora por provincia), también en `script.js`.
- **Umbral de envío gratis:** constante `FREE_SHIPPING` (hoy `150000`).
- **WhatsApp, mail y dirección:** en `index.html`, dentro del footer y del menú móvil. Hay un número de ejemplo (`5491100000000`) que conviene reemplazar.

## Qué incluye

- Catálogo de 9 fragancias con filtros por familia olfativa.
- Carrito lateral con cantidades, persistencia en `localStorage`, subtotal, envío y total.
- Envío gratis automático desde $150.000.
- Calculadora de envíos por provincia.
- Ficha de producto en modal.
- Sección de origen (Grasse → Palermo → materias primas argentinas).
- Newsletter, preguntas frecuentes, reseñas y footer.
- Diseño responsive, animaciones suaves y respeto por `prefers-reduced-motion`.

## Nota

El checkout es una demostración: al finalizar compra muestra un aviso para conectar Mercado Pago, transferencia o WhatsApp. No procesa pagos reales.
