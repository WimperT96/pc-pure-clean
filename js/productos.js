/* ==========================================================================
   Catálogo de productos
   Para agregar o cambiar un producto, edite esta lista.
   - categoria: "desinfeccion" | "limpieza" | "fuerte" | "epp"
   - precaucion: "bajo" | "medio" | "alto" (vacío "" para equipos de protección)
   - pictogramas: nombres de archivo de assets/icons/pictogramas/
   - presentaciones: cada tamaño con su precio en dólares
   - imagen: foto del producto (assets/img/productos/, formato .webp)
   - destacado: true para mostrarlo en la página de inicio
   - claves (opcional): otras palabras con las que se puede buscar
   Precios referenciales (sitio de demostración académica).
   ========================================================================== */

const CATEGORIAS = {
  desinfeccion: { nombre: "Desinfección", icono: "gota", descripcion: "Eliminan gérmenes y bacterias de superficies y manos." },
  limpieza: { nombre: "Limpieza", icono: "brillo", descripcion: "Para el aseo diario del hogar, oficinas y negocios." },
  fuerte: { nombre: "Línea fuerte", icono: "alerta", descripcion: "Productos potentes que exigen precaución extra." },
  epp: { nombre: "Equipos de protección", icono: "escudo", descripcion: "Todo lo necesario para manipular químicos con seguridad." }
};

const NIVELES_PRECAUCION = {
  bajo: "Precaución baja",
  medio: "Precaución media",
  alto: "Precaución alta"
};

const PRODUCTOS = [
  // ---------- Desinfección ----------
  {
    id: "hipoclorito",
    claves: "cloro lejía blanqueador",
    nombre: "Hipoclorito de sodio 5%",
    categoria: "desinfeccion",
    resumen: "Desinfectante y blanqueador para pisos, baños y superficies.",
    precaucion: "medio",
    pictogramas: ["corrosivo", "ambiente"],
    presentaciones: [{ nombre: "1 L", precio: 1.50 }, { nombre: "Galón 3.78 L", precio: 4.50 }],
    imagen: "assets/img/productos/hipoclorito.webp",
    destacado: true
  },
  {
    id: "alcohol",
    nombre: "Alcohol antiséptico 70%",
    categoria: "desinfeccion",
    resumen: "Desinfección de manos y superficies pequeñas de secado rápido.",
    precaucion: "medio",
    pictogramas: ["inflamable", "irritante"],
    presentaciones: [{ nombre: "500 ml", precio: 2.25 }, { nombre: "1 L", precio: 3.90 }],
    imagen: "assets/img/productos/alcohol.webp",
    destacado: true
  },
  {
    id: "amonio",
    claves: "desinfectante de pisos",
    nombre: "Desinfectante amonio cuaternario",
    categoria: "desinfeccion",
    resumen: "Desinfectante concentrado para pisos y áreas de alto tránsito.",
    precaucion: "medio",
    pictogramas: ["corrosivo", "ambiente"],
    presentaciones: [{ nombre: "1 L", precio: 3.50 }, { nombre: "Galón 3.78 L", precio: 10.90 }],
    imagen: "assets/img/productos/amonio.webp",
    destacado: false
  },
  {
    id: "gel",
    claves: "alcohol en gel",
    nombre: "Gel antibacterial 70%",
    categoria: "desinfeccion",
    resumen: "Higiene de manos sin agua, con glicerina para proteger la piel.",
    precaucion: "bajo",
    pictogramas: ["inflamable"],
    presentaciones: [{ nombre: "250 ml", precio: 1.95 }, { nombre: "1 L", precio: 5.50 }],
    imagen: "assets/img/productos/gel.webp",
    destacado: false
  },
  {
    id: "peroxido",
    claves: "agua oxigenada",
    nombre: "Peróxido de hidrógeno 3%",
    categoria: "desinfeccion",
    resumen: "Agua oxigenada para limpieza de heridas leves y superficies.",
    precaucion: "bajo",
    pictogramas: ["irritante"],
    presentaciones: [{ nombre: "500 ml", precio: 1.80 }],
    imagen: "assets/img/productos/peroxido.webp",
    destacado: false
  },

  // ---------- Limpieza ----------
  {
    id: "detergente",
    nombre: "Detergente líquido neutro",
    categoria: "limpieza",
    resumen: "Limpieza diaria de pisos, vajilla y superficies delicadas.",
    precaucion: "bajo",
    pictogramas: ["irritante"],
    presentaciones: [{ nombre: "1 L", precio: 2.40 }, { nombre: "Galón 3.78 L", precio: 7.20 }],
    imagen: "assets/img/productos/detergente.webp",
    destacado: true
  },
  {
    id: "desengrasante",
    nombre: "Desengrasante multiuso",
    categoria: "limpieza",
    resumen: "Remueve grasa de cocinas, campanas y maquinaria.",
    precaucion: "medio",
    pictogramas: ["irritante"],
    presentaciones: [{ nombre: "1 L", precio: 3.20 }, { nombre: "Galón 3.78 L", precio: 9.50 }],
    imagen: "assets/img/productos/desengrasante.webp",
    destacado: false
  },
  {
    id: "jabon",
    claves: "manos",
    nombre: "Jabón líquido para manos",
    categoria: "limpieza",
    resumen: "Fórmula suave con aroma fresco para uso frecuente.",
    precaucion: "bajo",
    pictogramas: [],
    presentaciones: [{ nombre: "500 ml", precio: 2.10 }, { nombre: "Galón 3.78 L", precio: 8.00 }],
    imagen: "assets/img/productos/jabon.webp",
    destacado: false
  },
  {
    id: "limpiavidrios",
    nombre: "Limpiavidrios",
    categoria: "limpieza",
    resumen: "Deja vidrios y espejos brillantes y sin marcas.",
    precaucion: "bajo",
    pictogramas: ["inflamable"],
    presentaciones: [{ nombre: "500 ml", precio: 1.90 }],
    imagen: "assets/img/productos/limpiavidrios.webp",
    destacado: false
  },
  {
    id: "neutralizador",
    nombre: "Neutralizador de olores",
    categoria: "limpieza",
    resumen: "Elimina malos olores en ambientes, telas y baños.",
    precaucion: "bajo",
    pictogramas: ["irritante"],
    presentaciones: [{ nombre: "500 ml", precio: 2.80 }],
    imagen: "assets/img/productos/neutralizador.webp",
    destacado: false
  },

  // ---------- Línea fuerte ----------
  {
    id: "muriatico",
    claves: "ácido clorhídrico sarro",
    nombre: "Ácido muriático",
    categoria: "fuerte",
    resumen: "Remueve sarro y manchas difíciles en pisos y baldosas.",
    precaucion: "alto",
    pictogramas: ["corrosivo", "irritante"],
    presentaciones: [{ nombre: "1 L", precio: 2.60 }],
    imagen: "assets/img/productos/muriatico.webp",
    destacado: false
  },
  {
    id: "destapacanerias",
    claves: "soda cáustica hidróxido de sodio",
    nombre: "Destapacañerías (sosa cáustica)",
    categoria: "fuerte",
    resumen: "Disuelve grasa y residuos que obstruyen tuberías.",
    precaucion: "alto",
    pictogramas: ["corrosivo"],
    presentaciones: [{ nombre: "500 g", precio: 3.40 }],
    imagen: "assets/img/productos/destapacanerias.webp",
    destacado: false
  },

  // ---------- Equipos de protección (EPP) ----------
  {
    id: "mandil",
    claves: "delantal",
    nombre: "Mandil impermeable P&C",
    categoria: "epp",
    resumen: "Protege la ropa y la piel de salpicaduras.",
    precaucion: "",
    pictogramas: [],
    presentaciones: [{ nombre: "Talla única", precio: 12.00 }],
    imagen: "assets/img/productos/mandil.webp",
    destacado: false
  },
  {
    id: "guantes",
    claves: "protección manos",
    nombre: "Guantes de nitrilo reutilizables",
    categoria: "epp",
    resumen: "Resistentes a químicos de limpieza, con buen agarre.",
    precaucion: "",
    pictogramas: [],
    presentaciones: [{ nombre: "Talla S", precio: 3.50 }, { nombre: "Talla M", precio: 3.50 }, { nombre: "Talla L", precio: 3.50 }],
    imagen: "assets/img/productos/guantes.webp",
    destacado: true
  },
  {
    id: "overol",
    claves: "traje",
    nombre: "Overol de protección P&C",
    categoria: "epp",
    resumen: "Protección de cuerpo completo para trabajos con químicos.",
    precaucion: "",
    pictogramas: [],
    presentaciones: [{ nombre: "Talla M", precio: 9.90 }, { nombre: "Talla L", precio: 9.90 }],
    imagen: "assets/img/productos/overol.webp",
    destacado: false
  },
  {
    id: "gafas",
    claves: "lentes protección ojos",
    nombre: "Gafas de seguridad",
    categoria: "epp",
    resumen: "Protegen los ojos de salpicaduras y vapores.",
    precaucion: "",
    pictogramas: [],
    presentaciones: [{ nombre: "Talla única", precio: 4.20 }],
    imagen: "assets/img/productos/gafas.webp",
    destacado: false
  },
  {
    id: "gorro",
    nombre: "Gorro desechable (x10)",
    categoria: "epp",
    resumen: "Mantiene el cabello protegido durante la limpieza.",
    precaucion: "",
    pictogramas: [],
    presentaciones: [{ nombre: "Paquete x10", precio: 2.00 }],
    imagen: "assets/img/productos/gorro.webp",
    destacado: false
  },
  {
    id: "botas",
    nombre: "Botas de caucho",
    categoria: "epp",
    resumen: "Impermeables y antideslizantes para áreas húmedas.",
    precaucion: "",
    pictogramas: [],
    presentaciones: [{ nombre: "Talla 38", precio: 16.50 }, { nombre: "Talla 40", precio: 16.50 }, { nombre: "Talla 42", precio: 16.50 }],
    imagen: "assets/img/productos/botas.webp",
    destacado: false
  }
];

/* Busca un producto por su id */
function buscarProducto(id) {
  return PRODUCTOS.find(producto => producto.id === id);
}
