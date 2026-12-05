/* ==========================================================================
   Página de Educación
   1. Pictogramas de peligro con su significado
   2. Guías paso a paso
   3. Videoteca (reproductor + lista)
   4. Primeros auxilios
   ========================================================================== */


/* 1. Pictogramas
   -------------------------------------------------------------------------- */
document.getElementById("lista-pictogramas").innerHTML = Object.entries(PICTOGRAMAS).map(([archivo, datos]) => `
  <div class="pictograma-info aparecer">
    <img src="assets/icons/pictogramas/${archivo}.svg" alt="">
    <div>
      <h4>${datos.nombre}</h4>
      <p>${datos.significado}</p>
    </div>
  </div>
`).join("");


/* 2. Guías paso a paso
   Cada guía corresponde a uno de los videos (mismo id).
   -------------------------------------------------------------------------- */
const GUIAS = [
  {
    id: "etiqueta", icono: "info", titulo: "Cómo leer una etiqueta",
    pasos: ["Identifica el nombre y la concentración del producto.", "Busca los pictogramas de peligro.", "Lee las instrucciones de uso y dilución.", "Ubica los primeros auxilios y teléfonos de emergencia.", "Revisa la fecha de fabricación o vencimiento."]
  },
  {
    id: "mezclas", icono: "prohibido", titulo: "No mezcles productos",
    pasos: ["Usa un solo producto a la vez.", "Enjuaga con agua antes de cambiar de producto.", "Nunca combines cloro con amoníaco, ácidos ni alcohol.", "Si sientes un olor fuerte o irritante, sal y ventila el lugar."]
  },
  {
    id: "dilucion", icono: "gota", titulo: "Cómo diluir correctamente",
    pasos: ["Lee la proporción indicada en la etiqueta.", "Usa un medidor que sea solo para limpieza.", "Coloca primero el agua y luego el producto.", "Prepara solo lo que vas a usar en el día.", "Rotula el recipiente si lo dejarás por unas horas."]
  },
  {
    id: "epp", icono: "guantes", titulo: "Usa tu equipo de protección",
    pasos: ["Ponte el mandil o ropa de manga larga.", "Coloca las gafas de seguridad.", "Pon los guantes por encima de los puños.", "Al terminar, lava los guantes puestos y retíralos sin tocar el exterior.", "Lávate bien las manos."]
  },
  {
    id: "almacenamiento", icono: "hogar", titulo: "Guarda los químicos de forma segura",
    pasos: ["Mantén cada producto en su envase original con etiqueta.", "Nunca uses botellas de bebidas para guardar químicos.", "Ubícalos en un lugar alto o con llave.", "Separa los ácidos del cloro y de los productos alcalinos.", "Lejos de alimentos, del calor y del sol."]
  },
  {
    id: "accidentes", icono: "alerta", titulo: "Qué hacer ante un accidente",
    pasos: ["Mantén la calma y aléjate de la fuente del peligro.", "Ojos: lava con agua durante 15 minutos.", "Piel: quita la ropa contaminada y lava con agua.", "Inhalación: busca aire fresco.", "Ingestión: no provoques el vómito y llama al ECU 911 con la etiqueta a mano."]
  }
];

document.getElementById("lista-guias").innerHTML = GUIAS.map((guia, indice) => `
  <article class="tarjeta guia aparecer" id="guia-${guia.id}">
    <div class="guia__cabecera">
      <span class="icono-circulo">${icono(guia.icono)}</span>
      <span class="guia__numero">Guía ${indice + 1}</span>
    </div>
    <h3>${guia.titulo}</h3>
    <ol class="lista-pasos">${guia.pasos.map(paso => `<li>${paso}</li>`).join("")}</ol>
    <a class="enlace-video" href="#video-${guia.id}" data-video="${guia.id}">${icono("play")} Ver video</a>
  </article>
`).join("");


/* 3. Videoteca
   Si el video tiene archivo (.mp4) o enlace de YouTube, se reproduce.
   Si no, se muestra un espacio provisional "Video en producción".
   -------------------------------------------------------------------------- */
const reproductor = document.getElementById("reproductor");
const listaVideos = document.getElementById("videoteca-lista");

/* Convierte un enlace de YouTube al formato para insertar */
function enlaceYoutube(url) {
  const id = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  return id ? `https://www.youtube.com/embed/${id[1]}` : null;
}

function mostrarVideoEnReproductor(id) {
  const video = VIDEOS.find(v => v.id === id) || VIDEOS[0];
  const guia = GUIAS.find(g => g.id === video.id);
  let pantalla;

  if (video.video && enlaceYoutube(video.video)) {
    pantalla = `<iframe src="${enlaceYoutube(video.video)}" title="${video.titulo}" allowfullscreen></iframe>`;
  } else if (video.video) {
    pantalla = `<video src="${video.video}" ${video.poster ? `poster="${video.poster}"` : ""} controls></video>`;
  } else {
    pantalla = `
      <div class="reproductor__provisional">
        <span class="video__provisional">${icono("matraz")}</span>
        <span class="tarjeta-video__play">${icono("play")}</span>
        <span class="insignia">Video en producción</span>
      </div>`;
  }

  reproductor.innerHTML = `
    <div class="reproductor__pantalla">${pantalla}</div>
    <div class="reproductor__info">
      <span class="insignia">${video.tema} · ${video.duracion}</span>
      <h3>${video.titulo}</h3>
      <p>${video.descripcion}</p>
      ${guia ? `<a class="enlace-video" href="#guia-${guia.id}">${icono("libro")} Leer la guía: ${guia.titulo}</a>` : ""}
    </div>`;

  listaVideos.querySelectorAll(".videoteca__item").forEach(item => {
    item.classList.toggle("activo", item.dataset.video === video.id);
    item.setAttribute("aria-current", item.dataset.video === video.id);
  });
}

listaVideos.innerHTML = VIDEOS.map(video => `
  <button class="videoteca__item" id="video-${video.id}" data-video="${video.id}" role="listitem">
    <span class="videoteca__miniatura">
      ${video.poster ? `<img src="${video.poster}" alt="">` : icono("play")}
    </span>
    <span class="videoteca__texto">
      <strong>${video.titulo}</strong>
      <small>${video.tema} · ${video.duracion}</small>
    </span>
  </button>
`).join("");

// Elegir un video de la lista o desde el enlace "Ver video" de una guía
document.addEventListener("click", evento => {
  const elemento = evento.target.closest("[data-video]");
  if (!elemento) return;
  evento.preventDefault();
  mostrarVideoEnReproductor(elemento.dataset.video);
  reproductor.scrollIntoView({ behavior: "smooth", block: "center" });
});

// Si se llega con un enlace como educacion.html#video-mezclas, se abre ese video
const videoInicial = location.hash.startsWith("#video-") ? location.hash.replace("#video-", "") : VIDEOS[0].id;
mostrarVideoEnReproductor(videoInicial);
if (location.hash.startsWith("#video-")) {
  setTimeout(() => reproductor.scrollIntoView({ block: "center" }), 300);
}


/* 4. Primeros auxilios
   -------------------------------------------------------------------------- */
document.getElementById("lista-auxilios").innerHTML = `
  <div class="auxilio aparecer">${icono("ojo")}<h4>Contacto con los ojos</h4><p>${PRIMEROS_AUXILIOS_BASE.ojos}</p></div>
  <div class="auxilio aparecer">${icono("guantes")}<h4>Contacto con la piel</h4><p>${PRIMEROS_AUXILIOS_BASE.piel}</p></div>
  <div class="auxilio aparecer">${icono("ventilacion")}<h4>Inhalación</h4><p>${PRIMEROS_AUXILIOS_BASE.inhalacion}</p></div>
  <div class="auxilio aparecer">${icono("alerta")}<h4>Ingestión</h4><p>${PRIMEROS_AUXILIOS_BASE.ingestion}</p></div>
`;

// Las tarjetas creadas aquí también aparecen con animación
document.querySelectorAll("main .aparecer:not(.visible)").forEach(elemento => observador.observe(elemento));
