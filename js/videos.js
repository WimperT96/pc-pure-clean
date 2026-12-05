/* ==========================================================================
   Videos educativos
   Cada video tiene un "poster" (miniatura) y un "video" (archivo .mp4 o enlace
   de YouTube). Mientras no existan, se muestra un espacio provisional.
   Los videos se generan en la carpeta pc-pure-clean-videos (ver su LEEME.md).
   ========================================================================== */

const VIDEOS = [
  {
    id: "etiqueta",
    titulo: "Lee la etiqueta antes de usar",
    descripcion: "Aprende a reconocer los pictogramas de peligro y las instrucciones de cada envase.",
    duracion: "0:56",
    tema: "Etiquetado",
    poster: "assets/videos/etiqueta.webp",
    video: "assets/videos/etiqueta.mp4"
  },
  {
    id: "mezclas",
    titulo: "Nunca mezcles cloro con otros productos",
    descripcion: "Por qué mezclar cloro con amoníaco o ácidos libera gases tóxicos.",
    duracion: "0:57",
    tema: "Prevención",
    poster: "assets/videos/mezclas.webp",
    video: "assets/videos/mezclas.mp4"
  },
  {
    id: "dilucion",
    titulo: "Cómo diluir correctamente",
    descripcion: "La medida justa de producto en agua para limpiar y desinfectar sin riesgos.",
    duracion: "0:51",
    tema: "Uso correcto",
    poster: "assets/videos/dilucion.webp",
    video: "assets/videos/dilucion.mp4"
  },
  {
    id: "epp",
    titulo: "Ponte tu equipo de protección",
    descripcion: "Guantes, gafas y mandil: el orden correcto para protegerte.",
    duracion: "0:58",
    tema: "Protección",
    poster: "assets/videos/epp.webp",
    video: "assets/videos/epp.mp4"
  },
  {
    id: "almacenamiento",
    titulo: "Guarda los químicos de forma segura",
    descripcion: "Envases originales, lugares altos y lejos del alcance de los niños.",
    duracion: "0:54",
    tema: "Almacenamiento",
    poster: "assets/videos/almacenamiento.webp",
    video: "assets/videos/almacenamiento.mp4"
  },
  {
    id: "accidentes",
    titulo: "Qué hacer ante un accidente",
    descripcion: "Primeros auxilios ante contacto con piel, ojos o inhalación.",
    duracion: "1:02",
    tema: "Primeros auxilios",
    poster: "assets/videos/accidentes.webp",
    video: "assets/videos/accidentes.mp4"
  }
];
