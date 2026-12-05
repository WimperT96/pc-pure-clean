/* ==========================================================================
   Página de productos (catálogo)
   Filtra por categoría, busca por texto y ordena por precio o nombre.
   También lee la dirección: productos.html?categoria=epp o ?buscar=cloro
   ========================================================================== */

const parametros = new URLSearchParams(window.location.search);

// Estado actual de los filtros
let categoriaActual = parametros.get("categoria") || "todas";
let textoBuscado = parametros.get("buscar") || "";
let ordenActual = "destacados";

const campoBuscar = document.getElementById("catalogo-buscar");
const campoOrden = document.getElementById("catalogo-orden");
const contenedorFiltros = document.getElementById("catalogo-filtros");
const contenedorLista = document.getElementById("catalogo-lista");
const textoResultado = document.getElementById("catalogo-resultado");
const mensajeVacio = document.getElementById("catalogo-vacio");

campoBuscar.value = textoBuscado;


/* Quita tildes y pasa a minúsculas para comparar textos ("Desinfección" = "desinfeccion") */
function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}


/* Botones de filtro por categoría */
function mostrarFiltros() {
  const opciones = [["todas", "Todos", "matraz"], ...Object.entries(CATEGORIAS).map(([clave, c]) => [clave, c.nombre, c.icono])];

  contenedorFiltros.innerHTML = opciones.map(([clave, nombre, nombreIcono]) => `
    <button class="filtro ${clave === categoriaActual ? "activo" : ""}" data-categoria="${clave}" aria-pressed="${clave === categoriaActual}">
      ${icono(nombreIcono)} ${nombre}
    </button>
  `).join("");
}


/* Aplica filtros, búsqueda y orden, y muestra los productos */
function mostrarProductos() {
  const busqueda = normalizar(textoBuscado.trim());

  let lista = PRODUCTOS.filter(producto => {
    const coincideCategoria = categoriaActual === "todas" || producto.categoria === categoriaActual;
    const textoProducto = normalizar(`${producto.nombre} ${producto.resumen} ${producto.claves || ""} ${CATEGORIAS[producto.categoria].nombre}`);
    return coincideCategoria && textoProducto.includes(busqueda);
  });

  if (ordenActual === "precio-menor") lista.sort((a, b) => a.presentaciones[0].precio - b.presentaciones[0].precio);
  if (ordenActual === "precio-mayor") lista.sort((a, b) => b.presentaciones[0].precio - a.presentaciones[0].precio);
  if (ordenActual === "nombre") lista.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  if (ordenActual === "destacados") lista.sort((a, b) => b.destacado - a.destacado);

  contenedorLista.innerHTML = lista.map(crearTarjetaProducto).join("");
  // En el catálogo las tarjetas se muestran directamente, sin animación
  contenedorLista.querySelectorAll(".aparecer").forEach(tarjeta => tarjeta.classList.add("visible"));

  mensajeVacio.hidden = lista.length > 0;
  textoResultado.textContent = lista.length === 1 ? "1 producto" : `${lista.length} productos`;

  // Actualiza la dirección para poder compartir la búsqueda
  const nuevosParametros = new URLSearchParams();
  if (categoriaActual !== "todas") nuevosParametros.set("categoria", categoriaActual);
  if (textoBuscado) nuevosParametros.set("buscar", textoBuscado);
  const consulta = nuevosParametros.toString();
  history.replaceState(null, "", consulta ? `?${consulta}` : location.pathname);
}


/* Eventos */
contenedorFiltros.addEventListener("click", evento => {
  const boton = evento.target.closest("[data-categoria]");
  if (!boton) return;
  categoriaActual = boton.dataset.categoria;
  mostrarFiltros();
  mostrarProductos();
});

campoBuscar.addEventListener("input", () => {
  textoBuscado = campoBuscar.value;
  mostrarProductos();
});

campoOrden.addEventListener("change", () => {
  ordenActual = campoOrden.value;
  mostrarProductos();
});

document.getElementById("catalogo-limpiar").addEventListener("click", () => {
  categoriaActual = "todas";
  textoBuscado = "";
  campoBuscar.value = "";
  mostrarFiltros();
  mostrarProductos();
});

mostrarFiltros();
mostrarProductos();
