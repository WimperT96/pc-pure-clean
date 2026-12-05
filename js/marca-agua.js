/* ==========================================================================
   Marca de agua
   Muestra un texto repetido en diagonal sobre toda la página, para que
   cualquier captura de pantalla lo lleve. No impide hacer clic ni leer.
   También bloquea el clic derecho y el arrastre de las imágenes.
   Para quitarla o cambiar el texto, edite "marcaDeAgua" en js/config.js.
   ========================================================================== */

function crearMarcaDeAgua(linea1, linea2) {
  // Evita que caracteres como "&" o "<" rompan el dibujo
  const limpiar = texto => texto.replace(/&/g, "&amp;").replace(/</g, "&lt;");

  // Un mosaico de 440 x 280 px con el texto inclinado; se repite en toda la pantalla.
  // Relleno azul oscuro con borde blanco: se ve sobre fondos claros y oscuros.
  const dibujo = `
    <svg xmlns="http://www.w3.org/2000/svg" width="440" height="280">
      <g transform="rotate(-28 220 140)" text-anchor="middle"
         font-family="Poppins, Arial, sans-serif"
         fill="rgba(1, 66, 125, 0.11)" stroke="rgba(255, 255, 255, 0.14)" stroke-width="0.8">
        <text x="220" y="136" font-size="22" font-weight="700" letter-spacing="2">${limpiar(linea1.toUpperCase())}</text>
        <text x="220" y="164" font-size="16" font-weight="600">${limpiar(linea2)}</text>
      </g>
    </svg>`;

  const capa = document.createElement("div");
  capa.className = "marca-agua";
  capa.setAttribute("aria-hidden", "true");
  capa.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(dibujo)}")`;
  document.body.appendChild(capa);
}

function protegerImagenes() {
  // Sin menú "Guardar imagen como..." ni arrastre de fotos y videos
  document.addEventListener("contextmenu", evento => {
    if (evento.target.closest("img, video")) evento.preventDefault();
  });
  document.addEventListener("dragstart", evento => {
    if (evento.target.closest("img")) evento.preventDefault();
  });
}

if (CONFIG.marcaDeAgua && CONFIG.marcaDeAgua.activa) {
  crearMarcaDeAgua(CONFIG.marcaDeAgua.texto, CONFIG.marcaDeAgua.autor);
  protegerImagenes();
}
