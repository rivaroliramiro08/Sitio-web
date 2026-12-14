# 🌿 Casa Pampa — Perfumería de autor argentina

> **Perfume que huele a *nosotros*.**
> Fórmulas creadas en Grasse, maceradas en Palermo y hechas con materias primas que tienen un mapa: jazmín del país, palo santo del Chaco y limón de Tucumán.

🔗 **Sitio en vivo:** [rivaroliramiro08.github.io/Sitio-web](https://rivaroliramiro08.github.io/Sitio-web/)

---

## 📖 Sobre el proyecto

Sitio web de **Casa Pampa**, una marca de perfumería de autor de Buenos Aires. Es una tienda online de una sola página (*landing + e-commerce*) que presenta la colección, cuenta el origen de los perfumes, explica los envíos y responde las dudas más comunes, con un carrito de compras integrado.

El sitio está publicado con **GitHub Pages**.

## ✨ Qué incluye

- **Colección filtrable** por familia olfativa: Cítricos, Florales, Amaderados e Intensos.
- **Edición limitada destacada:** *Oro de Salta* (Extrait de Parfum, 100 ml, 120 frascos numerados).
- **Sección "Origen":** el recorrido del perfume de Grasse (Francia) → Palermo (CABA) → materias primas argentinas → tu casa.
- **Envíos y retiro:** retiro en showroom, moto en CABA y Correo Argentino al resto del país, con **calculadora de envío por provincia**.
- **Carrito de compras** con subtotal, envío y total, control de stock y envío gratis a partir de $150.000.
- **Reseñas** de clientes.
- **Preguntas frecuentes** en formato acordeón (originalidad, duración, cómo probar, cuidados, devoluciones y envíos al exterior).
- **Newsletter** con 10 % de descuento en la primera compra.
- **Datos en Supabase:** catálogo (con stock), reseñas, suscriptores del newsletter y pedidos.
- **Accesibilidad:** enlace "Saltar al contenido" y navegación por secciones.
- **Diseño responsive** para celular, tablet y escritorio.

## 🧭 Secciones del sitio

| Sección | Descripción |
|---|---|
| **Colección** | Las nueve fragancias, con filtros por familia olfativa |
| **Origen** | Cómo se formula, macera y envasa cada perfume |
| **Envíos** | Costos, tiempos, retiro y calculadora por provincia |
| **Preguntas** | FAQ y contacto |

## 🚚 Envíos (resumen)

| Modalidad | Costo | Tiempo |
|---|---|---|
| Retiro en showroom (Palermo) | Sin cargo | Coordinado por WhatsApp |
| CABA en moto | $7.900 | 24 a 48 h hábiles |
| Todo el país (Correo Argentino) | $13.500 | 3 a 6 días hábiles |
| Compras desde $150.000 | **Gratis** | — |

Pagos con **Mercado Pago** o transferencia, hasta **3 cuotas sin interés**.

## 🛠️ Cómo correrlo en local

Es un sitio estático, así que no necesita instalación ni build.

```bash
# 1. Clonar el repositorio
git clone https://github.com/rivaroliramiro08/Sitio-web.git
cd Sitio-web

# 2. Abrir index.html en el navegador
#    o levantar un servidor local, por ejemplo:
python3 -m http.server 8000
# y entrar a http://localhost:8000
```

## 🗄️ Base de datos (Supabase)

El catálogo de perfumes, las reseñas, los suscriptores del newsletter y los pedidos se guardan en **Supabase**. El sitio funciona igual sin configurar (usa datos de demostración), pero para usar tu base:

1. Completá `supabase-config.js` con la **Project URL** y la **anon public key** de tu proyecto.
2. Ejecutá el contenido de `supabase/schema.sql` en **Supabase → SQL Editor → New query → Run**.
3. Recargá el sitio y verificá que los productos, reseñas, suscripciones y pedidos se guarden en las tablas.

📘 Guía completa paso a paso: **[SUPABASE.md](SUPABASE.md)** (incluye dónde encontrar las credenciales, cómo administrar el catálogo y cómo publicar los cambios).

## 🚀 Deploy

El sitio se publica automáticamente con **GitHub Pages** desde este repositorio:

1. En el repo, ir a **Settings → Pages**.
2. En *Source*, elegir la rama (por ejemplo `main`) y la carpeta raíz `/`.
3. Guardar. En unos minutos queda disponible en `https://rivaroliramiro08.github.io/Sitio-web/`.

## 📍 Contacto de la marca

- **Showroom:** Gorriti 4800, Palermo, CABA (jueves a sábado, 12 a 19 h)
- **Email:** hola@casapampa.com.ar
- **Atención:** lunes a viernes, 10 a 18 h

## 👤 Autor

Desarrollado por **[@rivaroliramiro08](https://github.com/rivaroliramiro08)**.

## 📄 Licencia

Todos los derechos reservados © 2026 Casa Pampa. Los textos, imágenes y la marca son propiedad de Casa Pampa.
Si querés liberar el código, agregá un archivo `LICENSE` (por ejemplo MIT) y actualizá esta sección.
