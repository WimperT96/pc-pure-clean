/* ==========================================================================
   Página Nosotros: datos de contacto y formulario (simulado)
   ========================================================================== */

// Datos de contacto desde js/config.js
document.getElementById("lista-contacto").innerHTML = `
  <li>${icono("telefono")}<div><span>Teléfono</span><strong>${CONFIG.telefono}</strong></div></li>
  <li>${icono("correo")}<div><span>Correo</span><strong>${CONFIG.correo}</strong></div></li>
  <li>${icono("ubicacion")}<div><span>Dirección</span><strong>${CONFIG.direccion}</strong></div></li>
  <li>${icono("reloj")}<div><span>Horario</span><strong>${CONFIG.horario}</strong></div></li>
`;


/* Formulario de contacto: revisa los campos y muestra un mensaje de éxito.
   Es una demostración: el mensaje no se envía a ningún servidor. */
const formulario = document.getElementById("formulario-contacto");
const mensajeError = document.getElementById("contacto-error");

formulario.addEventListener("submit", evento => {
  evento.preventDefault();

  // Marca en rojo los campos obligatorios vacíos o inválidos
  let valido = true;
  formulario.querySelectorAll("[required]").forEach(campo => {
    const campoValido = campo.value.trim() !== "" && campo.checkValidity();
    campo.classList.toggle("invalido", !campoValido);
    if (!campoValido) valido = false;
  });

  mensajeError.hidden = valido;
  if (!valido) return;

  const nombre = formulario.nombre.value.trim().split(" ")[0];
  formulario.innerHTML = `
    <div class="exito">
      <span class="icono-circulo icono-circulo--azul">${icono("check")}</span>
      <h3>¡Gracias, ${nombre}!</h3>
      <p>Recibimos tu mensaje. Te responderemos dentro de las próximas 24 horas.</p>
      <p class="texto-chico">(Demostración: el mensaje no se envió realmente.)</p>
    </div>`;
});
