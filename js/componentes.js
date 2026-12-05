/* ==========================================================================
   Componentes compartidos: cabecera, pie de página y panel del carrito
   Se escriben una sola vez aquí y aparecen en todas las páginas.
   Cada página indica cuál es su sección activa con <body data-pagina="...">.
   ========================================================================== */

// Rutas del logo (si cambia el logo, basta con reemplazar estos archivos)
const LOGO_COLOR = "assets/img/logo/logo-color.svg";
const LOGO_BLANCO = "assets/img/logo/logo-blanco.svg";

/* Devuelve el código de un icono del set (assets/icons/iconos.svg) */
function icono(nombre, clase = "icono") {
  return `<svg class="${clase}" aria-hidden="true"><use href="assets/icons/iconos.svg#${nombre}"></use></svg>`;
}

const ENLACES_MENU = [
  { pagina: "inicio", texto: "Inicio", url: "index.html" },
  { pagina: "productos", texto: "Productos", url: "productos.html" },
  { pagina: "educacion", texto: "Educación", url: "educacion.html" },
  { pagina: "nosotros", texto: "Nosotros", url: "nosotros.html" }
];


/* ---------- Cabecera ---------- */
function crearCabecera(paginaActiva) {
  const enlaces = ENLACES_MENU.map(enlace => `
    <a class="menu__enlace ${enlace.pagina === paginaActiva ? "activo" : ""}" href="${enlace.url}">${enlace.texto}</a>
  `).join("");

  return `
    <div class="contenedor cabecera__barra">
      <a class="cabecera__logo" href="index.html">
        <img src="${LOGO_COLOR}" alt="P&C Pure and Clean, ir al inicio">
      </a>

      <nav class="menu" id="menu" aria-label="Menú principal">
        ${enlaces}
      </nav>

      <div class="cabecera__acciones">
        <button class="boton-icono" id="abrir-buscador" aria-label="Buscar productos" aria-expanded="false">
          ${icono("buscar")}
        </button>
        <button class="boton-icono boton-carrito" id="abrir-carrito" aria-label="Abrir carrito">
          ${icono("carrito")}
          <span class="contador" data-contador-carrito>0</span>
        </button>
        <button class="boton-icono boton-menu" id="abrir-menu" aria-label="Abrir menú" aria-expanded="false">
          ${icono("menu")}
        </button>
      </div>
    </div>

    <form class="barra-busqueda" id="barra-busqueda" action="productos.html" role="search">
      <div class="contenedor">
        <div class="buscador">
          ${icono("buscar")}
          <input type="search" name="buscar" placeholder="¿Qué producto buscas? Ej. cloro, guantes..." aria-label="Buscar productos">
          <button class="boton boton--chico" type="submit">Buscar</button>
        </div>
      </div>
    </form>
  `;
}


/* ---------- Pie de página ---------- */
function crearPie() {
  const categorias = Object.entries(CATEGORIAS).map(([clave, categoria]) =>
    `<li><a href="productos.html?categoria=${clave}">${categoria.nombre}</a></li>`
  ).join("");

  const anio = new Date().getFullYear();

  return `
    <svg class="pie__onda" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 40C240 90 480 0 720 30S1200 90 1440 35V90H0Z" fill="currentColor"/>
    </svg>
    <div class="pie__fondo">
      <div class="contenedor pie__rejilla">
        <div class="pie__marca">
          <img src="${LOGO_BLANCO}" alt="P&C Pure and Clean">
          <p>${CONFIG.eslogan}. Más que productos, creamos conciencia.</p>
          <div class="pie__redes">
            <a href="${CONFIG.redes.facebook}" aria-label="Facebook">${icono("facebook")}</a>
            <a href="${CONFIG.redes.instagram}" aria-label="Instagram">${icono("instagram")}</a>
            <a href="${CONFIG.redes.tiktok}" aria-label="TikTok">${icono("tiktok")}</a>
          </div>
        </div>

        <div>
          <h4>Navegación</h4>
          <ul>
            ${ENLACES_MENU.map(enlace => `<li><a href="${enlace.url}">${enlace.texto}</a></li>`).join("")}
          </ul>
        </div>

        <div>
          <h4>Productos</h4>
          <ul>${categorias}</ul>
        </div>

        <div>
          <h4>Contacto</h4>
          <ul class="pie__contacto">
            <li>${icono("telefono")} ${CONFIG.telefono}</li>
            <li>${icono("correo")} ${CONFIG.correo}</li>
            <li>${icono("ubicacion")} ${CONFIG.direccion}</li>
            <li>${icono("reloj")} ${CONFIG.horario}</li>
          </ul>
        </div>
      </div>

      <div class="contenedor pie__legal">
        <p>© ${anio} ${CONFIG.marca} · Proyecto integrador universitario</p>
        <p>Sitio de demostración: productos, precios y datos de contacto ficticios.</p>
      </div>
    </div>
  `;
}


/* ---------- Panel lateral del carrito ---------- */
function crearPanelCarrito() {
  return `
    <div class="carrito-fondo" id="carrito-fondo"></div>
    <aside class="carrito" id="carrito" aria-label="Carrito de compras" aria-hidden="true">
      <div class="carrito__cabecera">
        <h3>Tu carrito</h3>
        <button class="boton-icono" id="cerrar-carrito" aria-label="Cerrar carrito">${icono("cerrar")}</button>
      </div>
      <div class="carrito__lista" id="carrito-lista"></div>
      <div class="carrito__pie">
        <div class="carrito__total">
          <span>Subtotal</span>
          <strong id="carrito-subtotal">$0.00</strong>
        </div>
        <a class="boton" id="carrito-finalizar" href="checkout.html">Finalizar compra ${icono("flecha-derecha")}</a>
        <p class="texto-chico">Sitio de demostración: no se realizan cobros reales.</p>
      </div>
    </aside>
    <div class="aviso" id="aviso" role="status" aria-live="polite"></div>
  `;
}


/* ---------- Insertar los componentes en la página ---------- */
const paginaActiva = document.body.dataset.pagina;
document.getElementById("cabecera").innerHTML = crearCabecera(paginaActiva);
document.getElementById("pie").innerHTML = crearPie();
document.body.insertAdjacentHTML("beforeend", crearPanelCarrito());
