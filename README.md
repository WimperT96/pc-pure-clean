# P&C Pure and Clean

**Productos químicos para un futuro más seguro**

Sitio web de demostración para la marca P&C Pure and Clean: comercialización de productos químicos de limpieza, desinfección y equipos de protección, junto con contenido educativo sobre su uso correcto y seguro.

Proyecto integrador universitario · Estudiante: Delgado Orbe Melanie Idamia

> Sitio académico de demostración: los productos, precios y datos de contacto son ficticios y la compra es simulada (no se realizan cobros). La información de seguridad es referencial con fines educativos.

## Páginas

| Página | Contenido |
|---|---|
| `index.html` | Inicio: portada, bloques de confianza, categorías, destacados, uso seguro y videos |
| `productos.html` | Catálogo con filtros, buscador y orden |
| `producto.html?id=...` | Ficha de producto con pestañas de seguridad y primeros auxilios |
| `educacion.html` | Pictogramas, guías, mezclas peligrosas, riesgos, protección y videos |
| `nosotros.html` | Historia, concepto creativo, misión, visión y contacto |
| `checkout.html` | Compra simulada en 4 pasos |
| `guia-estilo.html` | Guía visual de la marca (colores, tipografías, componentes) |

## Estructura

```
css/estilos.css        Todo el diseño (colores y tipografías al inicio, en variables)
js/config.js           Datos de contacto
js/productos.js        Catálogo de productos y precios
js/fichas.js           Información técnica y de seguridad de cada producto
js/videos.js           Lista de videos educativos
js/componentes.js      Cabecera, pie de página y carrito (compartidos)
js/carrito.js          Lógica del carrito
js/main.js             Funciones generales y página de inicio
js/catalogo.js, ficha.js, educacion.js, nosotros.js, checkout.js   Lógica de cada página
assets/img/            Logo, fotos de productos e imágenes de páginas
assets/icons/          Iconos y pictogramas de peligro
assets/shapes/         Formas decorativas
```

## Cómo editar

- **Cambiar un precio o un producto:** editar `js/productos.js`.
- **Cambiar datos de contacto:** editar `js/config.js`.
- **Agregar un video:** en `js/videos.js`, completar `video` (archivo .mp4 o enlace de YouTube) y `poster` (miniatura).
- **Cambiar el logo:** reemplazar los cuatro archivos de `assets/img/logo/` manteniendo sus nombres.
- **Cambiar colores:** editar las variables al inicio de `css/estilos.css`.
- **Quitar o cambiar la marca de agua:** en `js/config.js`, dentro de `marcaDeAgua`, poner `activa: false` o cambiar el texto.

## Tecnologías

HTML, CSS y JavaScript sin frameworks · Tipografías Poppins y Nunito (Google Fonts) · Imágenes generadas con Gemini (Google) · Publicado en GitHub Pages.
