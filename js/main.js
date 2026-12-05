/* ==========================================================================
   Funciones generales del sitio
   1. Menú móvil, buscador y cabecera
   2. Tarjetas reutilizables (productos, categorías, videos)
   3. Contenido de la página de inicio
   4. Animaciones al hacer scroll
   ========================================================================== */


/* 1. Menú móvil, buscador y cabecera
   -------------------------------------------------------------------------- */
const cabecera = document.getElementById("cabecera");
const botonMenu = document.getElementById("abrir-menu");
const botonBuscador = document.getElementById("abrir-buscador");

botonMenu.addEventListener("click", () => {
  const abierto = cabecera.classList.toggle("menu-abierto");
  botonMenu.setAttribute("aria-expanded", abierto);
  botonMenu.innerHTML = icono(abierto ? "cerrar" : "menu");
});

botonBuscador.addEventListener("click", () => {
  const abierto = cabecera.classList.toggle("buscador-abierto");
  botonBuscador.setAttribute("aria-expanded", abierto);
  if (abierto) {
    cabecera.querySelector(".barra-busqueda input").focus();
  }
});

// La cabecera toma sombra cuando la página baja
window.addEventListener("scroll", () => {
  cabecera.classList.toggle("con-sombra", window.scrollY > 10);
});

// La tecla Escape cierra el carrito, el menú y el buscador
document.addEventListener("keydown", evento => {
  if (evento.key !== "Escape") return;
  cerrarCarrito();
  cabecera.classList.remove("menu-abierto", "buscador-abierto");
});


/* 2. Tarjetas reutilizables
   -------------------------------------------------------------------------- */

/* Tarjeta de producto (se usa en Inicio, Productos y productos relacionados) */
function crearTarjetaProducto(producto) {
  const categoria = CATEGORIAS[producto.categoria];
  const precioDesde = producto.presentaciones[0].precio;
  const variasPresentaciones = producto.presentaciones.length > 1;

  const insignia = producto.precaucion
    ? `<span class="insignia insignia--${producto.precaucion}">${NIVELES_PRECAUCION[producto.precaucion]}</span>`
    : `<span class="insignia">${icono("escudo")} Protección</span>`;

  return `
    <article class="tarjeta-producto aparecer">
      <a class="tarjeta-producto__imagen" href="producto.html?id=${producto.id}">
        <img class="sello-marca" src="assets/img/logo/isotipo.svg" alt="">
        <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy">
      </a>
      <div class="tarjeta-producto__cuerpo">
        ${insignia}
        <h3><a href="producto.html?id=${producto.id}">${producto.nombre}</a></h3>
        <p class="texto-chico">${categoria.nombre} · ${producto.presentaciones.map(p => p.nombre).join(" / ")}</p>
        <div class="tarjeta-producto__acciones">
          <span class="precio">${variasPresentaciones ? "<small>desde</small> " : ""}${formatoPrecio(precioDesde)}</span>
          <button class="boton boton--chico" data-agregar="${producto.id}" aria-label="Agregar ${producto.nombre} al carrito">
            ${icono("carrito")} Agregar
          </button>
        </div>
      </div>
    </article>
  `;
}

/* Tarjeta de categoría */
function crearTarjetaCategoria(clave) {
  const categoria = CATEGORIAS[clave];
  const cantidad = PRODUCTOS.filter(producto => producto.categoria === clave).length;
  return `
    <a class="tarjeta tarjeta-categoria aparecer" href="productos.html?categoria=${clave}">
      <span class="icono-circulo">${icono(categoria.icono)}</span>
      <h3>${categoria.nombre}</h3>
      <p>${categoria.descripcion}</p>
      <span class="tarjeta-categoria__pie">${cantidad} productos ${icono("flecha-derecha")}</span>
    </a>
  `;
}

/* Tarjeta de video educativo (miniatura provisional si aún no hay video) */
function crearTarjetaVideo(video) {
  const miniatura = video.poster
    ? `<img src="${video.poster}" alt="" loading="lazy">`
    : `<span class="video__provisional">${icono("matraz")}</span>`;

  return `
    <a class="tarjeta-video aparecer" href="educacion.html#video-${video.id}">
      <div class="tarjeta-video__miniatura">
        ${miniatura}
        <span class="tarjeta-video__play">${icono("play")}</span>
        <span class="tarjeta-video__duracion">${video.duracion}</span>
      </div>
      <div class="tarjeta-video__cuerpo">
        <span class="insignia">${video.tema}</span>
        <h3>${video.titulo}</h3>
        <p class="texto-chico">${video.descripcion}</p>
      </div>
    </a>
  `;
}


/* 3. Contenido de la página de inicio
   -------------------------------------------------------------------------- */
const contenedorCategorias = document.getElementById("categorias-inicio");
if (contenedorCategorias) {
  contenedorCategorias.innerHTML = Object.keys(CATEGORIAS).map(crearTarjetaCategoria).join("");
}

const contenedorDestacados = document.getElementById("productos-destacados");
if (contenedorDestacados) {
  contenedorDestacados.innerHTML = PRODUCTOS
    .filter(producto => producto.destacado)
    .slice(0, 4)
    .map(crearTarjetaProducto)
    .join("");
}

const contenedorVideos = document.getElementById("videos-inicio");
if (contenedorVideos) {
  contenedorVideos.innerHTML = VIDEOS.slice(0, 3).map(crearTarjetaVideo).join("");
}


/* 4. Animaciones al hacer scroll
   Los elementos con la clase "aparecer" se muestran suavemente al entrar en pantalla.
   -------------------------------------------------------------------------- */
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visible");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".aparecer").forEach(elemento => observador.observe(elemento));
