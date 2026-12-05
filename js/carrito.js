/* ==========================================================================
   Carrito de compras
   Se guarda en el navegador del visitante (localStorage), así no se pierde
   al cambiar de página. Cada artículo guarda: id del producto, presentación
   elegida (posición en la lista de presentaciones) y cantidad.
   ========================================================================== */

const CLAVE_CARRITO = "pc-carrito";

/* Da formato de dólares: 4.5 -> "$4.50" */
function formatoPrecio(valor) {
  return "$" + valor.toFixed(2);
}

function obtenerCarrito() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
  } catch (error) {
    return [];
  }
}

function guardarCarrito(carrito) {
  try {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  } catch (error) {
    // Si el navegador no permite guardar, el carrito funciona solo en esta página
  }
  actualizarCarrito();
}

/* Agrega un producto. Si ya estaba con la misma presentación, suma la cantidad. */
function agregarAlCarrito(id, presentacion = 0, cantidad = 1) {
  const carrito = obtenerCarrito();
  const existente = carrito.find(item => item.id === id && item.presentacion === presentacion);

  if (existente) {
    existente.cantidad += cantidad;
  } else {
    carrito.push({ id, presentacion, cantidad });
  }

  guardarCarrito(carrito);
  const producto = buscarProducto(id);
  mostrarAviso(`${producto.nombre} se agregó al carrito`);
}

function cambiarCantidad(indice, cambio) {
  const carrito = obtenerCarrito();
  carrito[indice].cantidad += cambio;
  if (carrito[indice].cantidad < 1) {
    carrito.splice(indice, 1);
  }
  guardarCarrito(carrito);
}

function quitarDelCarrito(indice) {
  const carrito = obtenerCarrito();
  carrito.splice(indice, 1);
  guardarCarrito(carrito);
}

function vaciarCarrito() {
  guardarCarrito([]);
}

/* Devuelve los artículos con los datos completos del producto */
function detalleCarrito() {
  return obtenerCarrito()
    .map(item => {
      const producto = buscarProducto(item.id);
      if (!producto) return null;
      const presentacion = producto.presentaciones[item.presentacion];
      return { ...item, producto, presentacion, total: presentacion.precio * item.cantidad };
    })
    .filter(Boolean);
}

function subtotalCarrito() {
  return detalleCarrito().reduce((suma, item) => suma + item.total, 0);
}

function contarArticulos() {
  return obtenerCarrito().reduce((suma, item) => suma + item.cantidad, 0);
}


/* ---------- Mostrar el carrito en pantalla ---------- */
function actualizarCarrito() {
  // Contador de la cabecera
  const cantidad = contarArticulos();
  document.querySelectorAll("[data-contador-carrito]").forEach(contador => {
    contador.textContent = cantidad;
    contador.classList.toggle("visible", cantidad > 0);
  });

  // Lista del panel lateral
  const lista = document.getElementById("carrito-lista");
  if (!lista) return;

  const articulos = detalleCarrito();
  document.getElementById("carrito-subtotal").textContent = formatoPrecio(subtotalCarrito());
  document.getElementById("carrito-finalizar").classList.toggle("desactivado", articulos.length === 0);

  if (articulos.length === 0) {
    lista.innerHTML = `
      <div class="carrito__vacio">
        <span class="icono-circulo">${icono("carrito")}</span>
        <p>Tu carrito está vacío.</p>
        <a class="boton boton--suave boton--chico" href="productos.html">Ver productos</a>
      </div>`;
    return;
  }

  lista.innerHTML = articulos.map((item, indice) => `
    <div class="carrito__item">
      <img src="${item.producto.imagen}" alt="">
      <div class="carrito__info">
        <strong>${item.producto.nombre}</strong>
        <span class="texto-chico">${item.presentacion.nombre} · ${formatoPrecio(item.presentacion.precio)}</span>
        <div class="cantidad">
          <button data-accion="menos" data-indice="${indice}" aria-label="Quitar uno">${icono("menos")}</button>
          <span>${item.cantidad}</span>
          <button data-accion="mas" data-indice="${indice}" aria-label="Agregar uno">${icono("mas")}</button>
        </div>
      </div>
      <div class="carrito__lado">
        <strong>${formatoPrecio(item.total)}</strong>
        <button class="carrito__quitar" data-accion="quitar" data-indice="${indice}" aria-label="Eliminar del carrito">${icono("papelera")}</button>
      </div>
    </div>
  `).join("");
}


/* ---------- Abrir y cerrar el panel ---------- */
function abrirCarrito() {
  document.getElementById("aviso").classList.remove("visible");
  document.body.classList.add("carrito-abierto");
  document.getElementById("carrito").setAttribute("aria-hidden", "false");
}

function cerrarCarrito() {
  document.body.classList.remove("carrito-abierto");
  document.getElementById("carrito").setAttribute("aria-hidden", "true");
}

/* Mensaje breve en la esquina de la pantalla */
let temporizadorAviso;
function mostrarAviso(texto) {
  const aviso = document.getElementById("aviso");
  aviso.innerHTML = `${icono("check")} ${texto}`;
  aviso.classList.add("visible");
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => aviso.classList.remove("visible"), 2600);
}


/* ---------- Eventos del carrito ---------- */
document.getElementById("abrir-carrito").addEventListener("click", abrirCarrito);
document.getElementById("cerrar-carrito").addEventListener("click", cerrarCarrito);
document.getElementById("carrito-fondo").addEventListener("click", cerrarCarrito);

// Botones + / - / eliminar dentro del panel
document.getElementById("carrito-lista").addEventListener("click", evento => {
  const boton = evento.target.closest("[data-accion]");
  if (!boton) return;
  const indice = Number(boton.dataset.indice);
  if (boton.dataset.accion === "mas") cambiarCantidad(indice, 1);
  if (boton.dataset.accion === "menos") cambiarCantidad(indice, -1);
  if (boton.dataset.accion === "quitar") quitarDelCarrito(indice);
});

// Cualquier botón con data-agregar="id" agrega ese producto (en todas las páginas)
document.addEventListener("click", evento => {
  const boton = evento.target.closest("[data-agregar]");
  if (!boton) return;
  agregarAlCarrito(boton.dataset.agregar);
});

actualizarCarrito();
