/* ==========================================================================
   Compra simulada en 4 pasos: Datos → Entrega → Pago → Confirmación
   Es una demostración: no se cobra ni se envía nada.
   ========================================================================== */

const formularioCompra = document.getElementById("checkout-formulario");
const botonSiguiente = document.getElementById("checkout-siguiente");
const botonAtras = document.getElementById("checkout-atras");
const errorCompra = document.getElementById("checkout-error");
const camposDomicilio = document.getElementById("campos-domicilio");

let pasoActual = 1;

document.getElementById("texto-costo-envio").textContent = `${formatoPrecio(CONFIG.costoEnvio)} · 24 a 48 horas`;


/* ---------- Carrito vacío ---------- */
if (detalleCarrito().length === 0) {
  document.getElementById("pasos").remove();
  document.getElementById("checkout").innerHTML = `
    <div class="catalogo__vacio">
      <span class="icono-circulo">${icono("carrito")}</span>
      <h2>Tu carrito está vacío</h2>
      <p>Agrega productos para continuar con la compra.</p>
      <a class="boton" href="productos.html">Ver productos</a>
    </div>`;
} else {
  mostrarResumen();
  mostrarPaso(1);
}


/* ---------- Resumen del pedido ---------- */
function costoEnvio() {
  return formularioCompra.entrega.value === "domicilio" ? CONFIG.costoEnvio : 0;
}

function mostrarResumen() {
  document.getElementById("resumen-lista").innerHTML = detalleCarrito().map(item => `
    <li>
      <img src="${item.producto.imagen}" alt="">
      <div><strong>${item.producto.nombre}</strong><span class="texto-chico">${item.presentacion.nombre} · x${item.cantidad}</span></div>
      <span>${formatoPrecio(item.total)}</span>
    </li>`).join("");

  const subtotal = subtotalCarrito();
  const envio = costoEnvio();
  document.getElementById("resumen-subtotal").textContent = formatoPrecio(subtotal);
  document.getElementById("resumen-envio").textContent = envio ? formatoPrecio(envio) : "Gratis";
  document.getElementById("resumen-total").textContent = formatoPrecio(subtotal + envio);
}


/* ---------- Navegación entre pasos ---------- */
function mostrarPaso(numero) {
  pasoActual = numero;

  formularioCompra.querySelectorAll("fieldset").forEach(grupo => {
    grupo.hidden = Number(grupo.dataset.paso) !== numero;
  });

  document.querySelectorAll("#pasos li").forEach(paso => {
    const n = Number(paso.dataset.paso);
    paso.classList.toggle("activo", n === numero);
    paso.classList.toggle("completado", n < numero);
  });

  botonAtras.hidden = numero === 1;
  botonSiguiente.innerHTML = numero === 3
    ? `Confirmar pedido ${icono("check")}`
    : `Continuar ${icono("flecha-derecha")}`;
  errorCompra.hidden = true;
}

/* Revisa que los campos obligatorios del paso actual estén completos */
function pasoValido() {
  const grupo = formularioCompra.querySelector(`fieldset[data-paso="${pasoActual}"]`);
  let valido = true;

  grupo.querySelectorAll("input[required]").forEach(campo => {
    const campoValido = campo.value.trim() !== "" && campo.checkValidity();
    campo.classList.toggle("invalido", !campoValido);
    if (!campoValido) valido = false;
  });

  return valido;
}

// La dirección solo es obligatoria si se elige envío a domicilio
formularioCompra.addEventListener("change", evento => {
  if (evento.target.name !== "entrega") return;
  const domicilio = formularioCompra.entrega.value === "domicilio";
  camposDomicilio.hidden = !domicilio;
  formularioCompra.direccion.required = domicilio;
  mostrarResumen();
});

formularioCompra.addEventListener("submit", evento => {
  evento.preventDefault();
  if (!pasoValido()) {
    errorCompra.hidden = false;
    return;
  }
  if (pasoActual < 3) {
    mostrarPaso(pasoActual + 1);
  } else {
    confirmarPedido();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
});

botonAtras.addEventListener("click", () => mostrarPaso(pasoActual - 1));


/* ---------- Paso 4: confirmación ---------- */
function confirmarPedido() {
  const numeroPedido = "PC-" + Date.now().toString().slice(-6);
  const datos = formularioCompra;
  const total = subtotalCarrito() + costoEnvio();
  const entrega = datos.entrega.value === "domicilio"
    ? `Envío a domicilio: ${datos.direccion.value}`
    : "Retiro en tienda (Yaguachi)";

  document.querySelectorAll("#pasos li").forEach(paso => {
    paso.classList.remove("activo");
    paso.classList.add("completado");
  });

  document.getElementById("checkout").innerHTML = `
    <div class="tarjeta confirmacion">
      <span class="icono-circulo icono-circulo--azul">${icono("check")}</span>
      <h2>¡Pedido confirmado!</h2>
      <p class="texto-grande">Gracias, ${datos.nombre.value.trim().split(" ")[0]}. Tu número de pedido es <strong>${numeroPedido}</strong>.</p>
      <dl class="confirmacion__datos">
        <div><dt>Entrega</dt><dd>${entrega}</dd></div>
        <div><dt>Pago</dt><dd>${datos.pago.value}</dd></div>
        <div><dt>Total</dt><dd>${formatoPrecio(total)}</dd></div>
        <div><dt>Contacto</dt><dd>${datos.telefono.value} · ${datos.correo.value}</dd></div>
      </dl>
      <div class="franja-aviso">
        <span class="icono-circulo">${icono("libro")}</span>
        <div><h3>Antes de usar tus productos</h3><p>Revisa las guías de uso seguro y ten a mano el equipo de protección.</p></div>
        <a class="boton" href="educacion.html">Ver guías</a>
      </div>
      <p class="texto-chico">Demostración: no se realizó ningún cobro ni envío real.</p>
      <a class="boton boton--contorno" href="index.html">Volver al inicio</a>
    </div>`;

  vaciarCarrito();
}
