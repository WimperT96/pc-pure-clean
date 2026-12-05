/* ==========================================================================
   Página de ficha de producto (producto.html?id=...)
   Lee el id de la dirección y completa la página con los datos de
   productos.js (compra) y fichas.js (información técnica y de seguridad).
   ========================================================================== */

const idProducto = new URLSearchParams(window.location.search).get("id");
const producto = buscarProducto(idProducto);

// Relación entre el equipo recomendado en la ficha y el producto EPP que se vende
const EPP_EN_VENTA = { guantes: "guantes", gafas: "gafas", mandil: "mandil", botas: "botas" };

let presentacionElegida = 0;
let cantidadElegida = 1;


/* Si el producto no existe, se muestra un mensaje y un enlace al catálogo */
if (!producto) {
  document.querySelector(".seccion--ficha .contenedor").innerHTML = `
    <div class="catalogo__vacio">
      <span class="icono-circulo">${icono("buscar")}</span>
      <h2>Producto no encontrado</h2>
      <p>El producto que buscas no está disponible.</p>
      <a class="boton" href="productos.html">Ver todos los productos</a>
    </div>`;
  document.querySelector(".seccion--suave").remove();
} else {
  mostrarFicha();
}


function mostrarFicha() {
  const ficha = FICHAS[producto.id];
  const categoria = CATEGORIAS[producto.categoria];
  const esEquipo = producto.categoria === "epp";

  document.title = `${producto.nombre} | P&C Pure and Clean`;

  // Ruta de navegación
  document.getElementById("ficha-migas").innerHTML = `
    <a href="index.html">Inicio</a> <span>/</span>
    <a href="productos.html">Productos</a> <span>/</span>
    <a href="productos.html?categoria=${producto.categoria}">${categoria.nombre}</a> <span>/</span>
    ${producto.nombre}`;

  // Imagen y pictogramas
  const imagen = document.getElementById("ficha-imagen");
  imagen.src = producto.imagen;
  imagen.alt = producto.nombre;

  document.getElementById("ficha-pictogramas").innerHTML = producto.pictogramas.length
    ? producto.pictogramas.map(nombre => `
        <figure class="pictograma-ficha">
          <img class="pictograma" src="assets/icons/pictogramas/${nombre}.svg" alt="">
          <figcaption>${PICTOGRAMAS[nombre].nombre}</figcaption>
        </figure>`).join("")
    : `<p class="texto-chico">${icono("check")} ${esEquipo ? "Equipo de protección personal" : "Sin pictogramas de peligro"}</p>`;

  // Datos principales
  document.getElementById("ficha-categoria").innerHTML = `${icono(categoria.icono)} ${categoria.nombre}`;
  document.getElementById("ficha-nombre").textContent = producto.nombre;
  document.getElementById("ficha-resumen").textContent = producto.resumen;
  document.getElementById("ficha-precaucion").innerHTML = producto.precaucion
    ? `<span class="insignia insignia--${producto.precaucion}">${icono("alerta")} ${NIVELES_PRECAUCION[producto.precaucion]}</span>`
    : "";

  mostrarPresentaciones();
  activarCompra();
  mostrarPestanas(ficha, esEquipo);
  mostrarVideo(ficha, esEquipo);
  mostrarRelacionados(ficha, esEquipo);
}


/* ---------- Presentaciones, precio y cantidad ---------- */
function mostrarPresentaciones() {
  const contenedor = document.getElementById("ficha-presentaciones");
  contenedor.innerHTML = producto.presentaciones.map((presentacion, indice) => `
    <button class="presentacion ${indice === presentacionElegida ? "activa" : ""}" role="radio"
            aria-checked="${indice === presentacionElegida}" data-indice="${indice}">
      ${presentacion.nombre}
      <small>${formatoPrecio(presentacion.precio)}</small>
    </button>`).join("");

  document.getElementById("ficha-precio").textContent =
    formatoPrecio(producto.presentaciones[presentacionElegida].precio);
}

function cambiarCantidadFicha(cambio) {
  cantidadElegida = Math.max(1, cantidadElegida + cambio);
  document.getElementById("ficha-cantidad").textContent = cantidadElegida;
}

/* Botones de presentación, cantidad y "Agregar al carrito" */
function activarCompra() {
  document.getElementById("ficha-presentaciones").addEventListener("click", evento => {
    const boton = evento.target.closest("[data-indice]");
    if (!boton) return;
    presentacionElegida = Number(boton.dataset.indice);
    mostrarPresentaciones();
  });

  document.getElementById("ficha-menos").addEventListener("click", () => cambiarCantidadFicha(-1));
  document.getElementById("ficha-mas").addEventListener("click", () => cambiarCantidadFicha(1));

  document.getElementById("ficha-agregar").addEventListener("click", () => {
    agregarAlCarrito(producto.id, presentacionElegida, cantidadElegida);
  });
}


/* ---------- Pestañas de información ---------- */
function lista(elementos, clase = "lista-check") {
  return `<ul class="${clase}">${elementos.map(texto => `<li>${texto}</li>`).join("")}</ul>`;
}

function tablaEspecificaciones(datos) {
  return `<table class="tabla-datos"><tbody>
    ${Object.entries(datos).map(([nombre, valor]) => `<tr><th>${nombre}</th><td>${valor}</td></tr>`).join("")}
  </tbody></table>`;
}

function mostrarPestanas(ficha, esEquipo) {
  let pestanas;

  if (esEquipo) {
    const recomendados = ficha.recomendadoPara.map(buscarProducto).filter(Boolean);
    pestanas = [
      { titulo: "Descripción y usos", contenido: `<p>${ficha.descripcion}</p><h3>Usos</h3>${lista(ficha.usos)}` },
      { titulo: "Especificaciones", contenido: tablaEspecificaciones(ficha.especificaciones) },
      { titulo: "Cuidados", contenido: lista(ficha.cuidados) },
      { titulo: "Recomendado para", contenido: `<p>Úsalo al trabajar con estos productos:</p>
          <ul class="lista-enlaces">${recomendados.map(p => `<li><a href="producto.html?id=${p.id}">${icono("flecha-derecha")} ${p.nombre}</a></li>`).join("")}</ul>` }
    ];
  } else {
    const auxilios = { ...PRIMEROS_AUXILIOS_BASE, ...(ficha.primerosAuxilios || {}) };
    const equipo = ficha.epp.length
      ? `<div class="equipo-lista">${ficha.epp.map(clave => `<span class="equipo">${icono(EQUIPOS[clave].icono)} ${EQUIPOS[clave].nombre}</span>`).join("")}</div>`
      : `<p>Para uso normal no se requiere equipo especial. Evita el contacto con los ojos.</p>`;

    pestanas = [
      { titulo: "Descripción y usos", contenido: `
          <p>${ficha.descripcion}</p>
          <div class="columnas-2">
            <div><h3>Usos</h3>${lista(ficha.usos)}</div>
            <div><h3>Modo de uso</h3>${lista(ficha.modoUso, "lista-pasos")}</div>
          </div>` },
      { titulo: "Especificaciones", contenido: tablaEspecificaciones(ficha.especificaciones) },
      { titulo: "Seguridad", contenido: `
          <div class="columnas-2">
            <div><h3>Precauciones</h3>${lista(ficha.seguridad, "lista-alerta")}</div>
            <div class="caja-peligro"><h3>${icono("prohibido")} Nunca mezclar con</h3>${lista(ficha.noMezclar, "lista-prohibido")}</div>
          </div>
          <h3>Equipo de protección recomendado</h3>${equipo}` },
      { titulo: "Primeros auxilios", contenido: `
          <div class="auxilios">
            <div class="auxilio">${icono("ojo")}<h4>Contacto con los ojos</h4><p>${auxilios.ojos}</p></div>
            <div class="auxilio">${icono("guantes")}<h4>Contacto con la piel</h4><p>${auxilios.piel}</p></div>
            <div class="auxilio">${icono("ventilacion")}<h4>Inhalación</h4><p>${auxilios.inhalacion}</p></div>
            <div class="auxilio">${icono("alerta")}<h4>Ingestión</h4><p>${auxilios.ingestion}</p></div>
          </div>
          <p class="emergencia">${icono("telefono")} Emergencias: <strong>ECU 911</strong> · Centro toxicológico CIATOX: <strong>1800 836 366</strong></p>` },
      { titulo: "Almacenamiento", contenido: lista(ficha.almacenamiento) }
    ];
  }

  const botones = document.getElementById("pestanas-botones");
  const contenido = document.getElementById("pestanas-contenido");

  botones.innerHTML = pestanas.map((pestana, indice) => `
    <button class="pestana" role="tab" id="pestana-${indice}" aria-controls="panel-${indice}"
            aria-selected="${indice === 0}" tabindex="${indice === 0 ? 0 : -1}">${pestana.titulo}</button>`).join("");

  contenido.innerHTML = pestanas.map((pestana, indice) => `
    <div class="panel" role="tabpanel" id="panel-${indice}" aria-labelledby="pestana-${indice}" ${indice === 0 ? "" : "hidden"}>
      ${pestana.contenido}
    </div>`).join("") + `<p class="texto-chico aviso-referencial">${icono("info")} Información referencial con fines educativos. Lee siempre la etiqueta del envase.</p>`;

  // Cambiar de pestaña con clic o con las flechas del teclado
  function activarPestana(indice) {
    botones.querySelectorAll(".pestana").forEach((boton, i) => {
      boton.setAttribute("aria-selected", i === indice);
      boton.tabIndex = i === indice ? 0 : -1;
    });
    contenido.querySelectorAll(".panel").forEach((panel, i) => { panel.hidden = i !== indice; });
  }

  botones.addEventListener("click", evento => {
    const boton = evento.target.closest(".pestana");
    if (boton) activarPestana([...botones.children].indexOf(boton));
  });

  botones.addEventListener("keydown", evento => {
    const actual = [...botones.children].findIndex(boton => boton.getAttribute("aria-selected") === "true");
    let siguiente = null;
    if (evento.key === "ArrowRight") siguiente = (actual + 1) % pestanas.length;
    if (evento.key === "ArrowLeft") siguiente = (actual - 1 + pestanas.length) % pestanas.length;
    if (siguiente !== null) {
      activarPestana(siguiente);
      botones.children[siguiente].focus();
    }
  });
}


/* ---------- Video relacionado ---------- */
function mostrarVideo(ficha, esEquipo) {
  const video = VIDEOS.find(v => v.id === (esEquipo ? "epp" : ficha.video));
  const caja = document.getElementById("ficha-video");
  if (!video) {
    caja.remove();
    return;
  }
  caja.innerHTML = `
    <span class="icono-circulo icono-circulo--azul">${icono("play")}</span>
    <div>
      <h3>Antes de usar, mira el video</h3>
      <p>${video.titulo}: ${video.descripcion}</p>
    </div>
    <a class="boton" href="educacion.html#video-${video.id}">Ver video</a>`;
}


/* ---------- Productos relacionados ---------- */
function mostrarRelacionados(ficha, esEquipo) {
  // Para químicos: primero el equipo de protección recomendado; para EPP: los productos con los que se usa
  const sugeridos = esEquipo
    ? ficha.recomendadoPara
    : ficha.epp.map(clave => EPP_EN_VENTA[clave]).filter(Boolean);

  const mismaCategoria = PRODUCTOS
    .filter(p => p.categoria === producto.categoria)
    .map(p => p.id);

  const ids = [...new Set([...sugeridos, ...mismaCategoria])]
    .filter(id => id !== producto.id)
    .slice(0, 4);

  document.getElementById("relacionados-titulo").textContent = esEquipo
    ? "Productos con los que se usa"
    : (ficha.epp.length ? "Protección recomendada y productos similares" : "Productos similares");

  const contenedor = document.getElementById("ficha-relacionados");
  contenedor.innerHTML = ids.map(buscarProducto).map(crearTarjetaProducto).join("");
  contenedor.querySelectorAll(".aparecer").forEach(tarjeta => observador.observe(tarjeta));
}
