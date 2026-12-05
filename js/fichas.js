/* ==========================================================================
   Fichas técnicas y de seguridad de cada producto
   Información REFERENCIAL con fines educativos (proyecto académico).
   Cada ficha usa el mismo "id" que el producto en productos.js.

   Campos de los productos químicos:
   - descripcion, usos, modoUso, especificaciones
   - seguridad (precauciones), noMezclar, epp (equipo recomendado)
   - primerosAuxilios (si no se indica, se usan los generales)
   - almacenamiento, video (id del video relacionado en videos.js)
   Campos de los equipos de protección (EPP):
   - descripcion, usos, especificaciones, cuidados, recomendadoPara
   ========================================================================== */

// Primeros auxilios generales para productos químicos de limpieza
const PRIMEROS_AUXILIOS_BASE = {
  ojos: "Lavar de inmediato con abundante agua limpia durante 15 minutos, manteniendo los párpados abiertos. Buscar atención médica.",
  piel: "Retirar la ropa contaminada y lavar la zona con abundante agua y jabón. Si aparece irritación, consultar a un médico.",
  inhalacion: "Llevar a la persona a un lugar ventilado. Si tiene dificultad para respirar, llamar al ECU 911.",
  ingestion: "NO provocar el vómito. Enjuagar la boca con agua y llamar al ECU 911 o al CIATOX (1800 836 366) con la etiqueta a mano."
};

// Nombres de los equipos de protección (para mostrarlos con su icono)
const EQUIPOS = {
  guantes: { nombre: "Guantes", icono: "guantes" },
  gafas: { nombre: "Gafas de seguridad", icono: "gafas" },
  mascarilla: { nombre: "Mascarilla", icono: "mascarilla" },
  mandil: { nombre: "Mandil impermeable", icono: "escudo" },
  botas: { nombre: "Botas de caucho", icono: "paquete" }
};

const FICHAS = {
  // ---------- Desinfección ----------
  hipoclorito: {
    descripcion: "Solución de hipoclorito de sodio al 5% de uso doméstico. Desinfecta y blanquea superficies duras, elimina bacterias, virus y hongos.",
    usos: ["Desinfección de pisos, baños y cocinas", "Blanqueo de ropa blanca", "Desinfección de tablas de picar y utensilios (bien enjuagados)"],
    modoUso: ["Para superficies: 20 ml (4 cucharaditas) por cada litro de agua.", "Aplicar con paño o trapeador y dejar actuar 10 minutos.", "Enjuagar las superficies que tienen contacto con alimentos.", "Preparar la mezcla el mismo día; pierde efecto con el tiempo."],
    especificaciones: { "Concentración": "5% de hipoclorito de sodio", "pH": "11 a 13 (alcalino)", "Aspecto": "Líquido amarillo verdoso", "Olor": "Característico a cloro" },
    seguridad: ["Usar siempre diluido, nunca puro sobre la piel.", "Trabajar con ventanas abiertas.", "No aplicar sobre metales, telas de color ni madera sin sellar."],
    noMezclar: ["Amoníaco o limpiadores con amoníaco", "Ácido muriático, vinagre u otros ácidos", "Alcohol", "Otros desinfectantes"],
    epp: ["guantes", "gafas"],
    almacenamiento: ["En su envase original, bien cerrado.", "Lejos del sol y del calor.", "Fuera del alcance de niños y mascotas.", "Separado de ácidos y amoníaco."],
    video: "mezclas"
  },
  alcohol: {
    descripcion: "Alcohol etílico al 70%, la concentración más eficaz para desinfectar. Se evapora rápido y no deja residuos.",
    usos: ["Desinfección de manos", "Limpieza de superficies pequeñas: celulares, manijas, teclados", "Desinfección de termómetros y tijeras"],
    modoUso: ["Aplicar directamente con un paño limpio o atomizador.", "Frotar y dejar secar al aire.", "No requiere enjuague."],
    especificaciones: { "Concentración": "70% de alcohol etílico", "Aspecto": "Líquido transparente", "Olor": "Característico a alcohol", "Punto de inflamación": "Aproximadamente 21 °C" },
    seguridad: ["Es inflamable: mantener lejos de fuego, cocinas encendidas y cigarrillos.", "No ingerir.", "Evitar el contacto con los ojos."],
    noMezclar: ["Cloro (hipoclorito de sodio)", "Peróxido de hidrógeno concentrado"],
    epp: ["guantes"],
    almacenamiento: ["Bien cerrado para que no se evapore.", "En lugar fresco, lejos de fuentes de calor.", "Fuera del alcance de los niños."],
    video: "etiqueta"
  },
  amonio: {
    descripcion: "Desinfectante concentrado a base de sales de amonio cuaternario. Elimina gérmenes y deja aroma agradable en áreas de alto tránsito.",
    usos: ["Desinfección de pisos en hogares, oficinas y negocios", "Baños públicos y áreas comunes", "Superficies lavables"],
    modoUso: ["Diluir 10 ml por cada litro de agua (o según la etiqueta).", "Aplicar con trapeador o paño.", "Dejar actuar 10 minutos.", "Enjuagar superficies en contacto con alimentos."],
    especificaciones: { "Principio activo": "Cloruro de benzalconio (amonio cuaternario)", "pH": "6 a 8", "Aspecto": "Líquido de color", "Uso": "Concentrado, siempre diluir" },
    seguridad: ["El producto concentrado irrita la piel y los ojos.", "Usar guantes al preparar la dilución.", "No verter puro en ríos ni desagües naturales."],
    noMezclar: ["Cloro", "Detergentes aniónicos (pierde efecto)", "Ácidos"],
    epp: ["guantes", "gafas"],
    almacenamiento: ["En su envase original y cerrado.", "Lejos del sol.", "Fuera del alcance de los niños."],
    video: "dilucion"
  },
  gel: {
    descripcion: "Gel desinfectante para manos con 70% de alcohol y glicerina que ayuda a proteger la piel.",
    usos: ["Higiene de manos cuando no hay agua y jabón", "Uso en oficinas, transporte y lugares públicos"],
    modoUso: ["Aplicar una porción en la palma.", "Frotar todas las partes de las manos durante 20 segundos.", "Dejar secar sin enjuagar."],
    especificaciones: { "Concentración": "70% de alcohol", "Aspecto": "Gel transparente", "Contiene": "Glicerina" },
    seguridad: ["Inflamable: no acercar al fuego hasta que se seque.", "Uso externo solamente.", "Supervisar su uso en niños."],
    noMezclar: ["Cloro"],
    epp: [],
    almacenamiento: ["Bien cerrado.", "Lejos del calor y del sol directo."],
    video: "etiqueta"
  },
  peroxido: {
    descripcion: "Agua oxigenada al 3%, desinfectante suave de uso doméstico y botiquín.",
    usos: ["Limpieza de heridas leves", "Desinfección de superficies pequeñas", "Eliminación de manchas orgánicas"],
    modoUso: ["Aplicar directamente con gasa o algodón.", "En superficies, dejar actuar 5 minutos y limpiar."],
    especificaciones: { "Concentración": "3% de peróxido de hidrógeno", "Aspecto": "Líquido transparente", "Olor": "Inodoro" },
    seguridad: ["Puede irritar los ojos.", "Puede decolorar telas y cabello."],
    noMezclar: ["Vinagre (forma un ácido corrosivo)", "Cloro", "Amoníaco"],
    epp: ["guantes"],
    almacenamiento: ["En envase oscuro y cerrado: la luz lo degrada.", "En lugar fresco."],
    video: "mezclas"
  },

  // ---------- Limpieza ----------
  detergente: {
    descripcion: "Detergente líquido de pH neutro, suave con las superficies y con las manos.",
    usos: ["Lavado de vajilla", "Limpieza de pisos y superficies delicadas", "Limpieza general del hogar"],
    modoUso: ["Para pisos: 1 tapa (20 ml) en un balde de 5 litros de agua.", "Para vajilla: aplicar unas gotas en la esponja húmeda.", "Enjuagar con agua."],
    especificaciones: { "pH": "6.5 a 7.5 (neutro)", "Aspecto": "Líquido viscoso", "Biodegradable": "Sí" },
    seguridad: ["Evitar el contacto con los ojos.", "Mantener fuera del alcance de los niños."],
    noMezclar: ["Cloro (puede generar vapores irritantes)"],
    epp: [],
    almacenamiento: ["Bien cerrado, en lugar seco."],
    video: "dilucion"
  },
  desengrasante: {
    descripcion: "Limpiador alcalino que disuelve grasa y suciedad pesada en cocinas y áreas de trabajo.",
    usos: ["Cocinas, hornos y campanas extractoras", "Pisos de talleres y garajes", "Maquinaria y herramientas"],
    modoUso: ["Para grasa ligera: diluir 1 parte en 10 de agua.", "Para grasa pesada: usar puro y dejar actuar 5 minutos.", "Frotar y enjuagar con abundante agua."],
    especificaciones: { "pH": "11 a 12 (alcalino)", "Aspecto": "Líquido", "Uso": "Puro o diluido" },
    seguridad: ["Irrita la piel y los ojos: usar guantes.", "No aplicar sobre aluminio ni superficies pintadas.", "Ventilar el área."],
    noMezclar: ["Ácidos (ácido muriático, vinagre)", "Cloro"],
    epp: ["guantes", "gafas"],
    almacenamiento: ["En su envase original.", "Separado de los ácidos.", "Fuera del alcance de los niños."],
    video: "epp"
  },
  jabon: {
    descripcion: "Jabón líquido para manos de fórmula suave, con aroma fresco, para uso frecuente.",
    usos: ["Lavado de manos en hogares, oficinas y negocios"],
    modoUso: ["Mojar las manos.", "Aplicar una porción y frotar durante 20 segundos.", "Enjuagar y secar con toalla limpia."],
    especificaciones: { "pH": "5.5 a 7", "Aspecto": "Líquido cremoso", "Aroma": "Fresco" },
    seguridad: ["Evitar el contacto con los ojos."],
    noMezclar: ["No mezclar con otros productos de limpieza"],
    epp: [],
    almacenamiento: ["En lugar fresco y seco."],
    video: "etiqueta"
  },
  limpiavidrios: {
    descripcion: "Limpiador con alcohol que deja vidrios, espejos y pantallas brillantes y sin marcas.",
    usos: ["Ventanas y espejos", "Vitrinas", "Superficies brillantes"],
    modoUso: ["Rociar a 20 cm de la superficie.", "Limpiar con paño seco de microfibra.", "Usar en superficies frías, no al sol directo."],
    especificaciones: { "Base": "Agua y alcohol", "Aspecto": "Líquido azul transparente" },
    seguridad: ["Contiene alcohol: mantener lejos del fuego.", "No rociar hacia la cara."],
    noMezclar: ["Cloro", "Amoníaco"],
    epp: [],
    almacenamiento: ["Bien cerrado, lejos del calor."],
    video: "etiqueta"
  },
  neutralizador: {
    descripcion: "Ambientador que neutraliza malos olores en lugar de solo cubrirlos.",
    usos: ["Ambientes cerrados", "Telas y muebles", "Baños"],
    modoUso: ["Rociar en el ambiente o a 30 cm de las telas.", "Probar antes en una zona poco visible de la tela."],
    especificaciones: { "Aspecto": "Líquido transparente", "Aroma": "Floral suave" },
    seguridad: ["No rociar sobre personas ni mascotas.", "Ventilar después de usar."],
    noMezclar: ["No mezclar con otros productos"],
    epp: [],
    almacenamiento: ["En lugar fresco, lejos del sol."],
    video: "almacenamiento"
  },

  // ---------- Línea fuerte ----------
  muriatico: {
    descripcion: "Solución de ácido clorhídrico para eliminar sarro, cemento y manchas difíciles. Es un producto corrosivo que exige mucho cuidado.",
    usos: ["Eliminación de sarro en baldosas y sanitarios", "Restos de cemento en pisos", "Manchas minerales difíciles"],
    modoUso: ["Agregar SIEMPRE el ácido al agua, nunca el agua al ácido.", "Diluir 1 parte de ácido en 10 partes de agua.", "Aplicar con brocha o cepillo, sin frotar con las manos.", "Enjuagar con abundante agua."],
    especificaciones: { "Concentración": "Ácido clorhídrico diluido", "pH": "Menor a 1 (muy ácido)", "Aspecto": "Líquido incoloro a amarillento", "Olor": "Penetrante e irritante" },
    seguridad: ["Causa quemaduras graves en piel y ojos.", "Sus vapores irritan las vías respiratorias: usar solo con buena ventilación.", "No usar sobre mármol, metales ni superficies esmaltadas."],
    noMezclar: ["Cloro: libera gas cloro, muy tóxico", "Sosa cáustica u otros destapacañerías: reacción violenta", "Metales"],
    epp: ["guantes", "gafas", "mascarilla", "mandil", "botas"],
    primerosAuxilios: {
      ojos: "Lavar de inmediato con abundante agua durante al menos 15 minutos. Llamar al ECU 911.",
      piel: "Quitar la ropa contaminada y lavar con abundante agua durante 15 minutos. Buscar atención médica.",
      inhalacion: "Salir al aire libre de inmediato. Si hay tos intensa o dificultad para respirar, llamar al ECU 911.",
      ingestion: "NO provocar el vómito. Enjuagar la boca y llamar al ECU 911 o al CIATOX (1800 836 366)."
    },
    almacenamiento: ["En su envase original, con tapa de seguridad.", "En lugar ventilado y bajo llave.", "Lejos del cloro y de productos alcalinos.", "Nunca en botellas de bebidas."],
    video: "accidentes"
  },
  destapacanerias: {
    descripcion: "Hidróxido de sodio (sosa cáustica) en escamas que disuelve grasa, cabello y residuos orgánicos en tuberías.",
    usos: ["Destapar lavaplatos y lavamanos", "Mantenimiento de desagües"],
    modoUso: ["Verter 2 a 3 cucharadas directamente en el desagüe.", "Agregar lentamente 1 taza de agua fría.", "Esperar 30 minutos y enjuagar con agua.", "No usar agua caliente: la reacción produce calor."],
    especificaciones: { "Principio activo": "Hidróxido de sodio", "pH": "14 (muy alcalino)", "Aspecto": "Escamas o perlas blancas" },
    seguridad: ["Causa quemaduras graves en piel y ojos.", "No asomarse al desagüe mientras actúa.", "No usar en tuberías de aluminio."],
    noMezclar: ["Ácido muriático u otros ácidos: reacción violenta", "Otros destapacañerías", "Agua caliente"],
    epp: ["guantes", "gafas", "mascarilla", "mandil"],
    primerosAuxilios: {
      ojos: "Lavar de inmediato con abundante agua durante al menos 15 minutos. Llamar al ECU 911.",
      piel: "Retirar los restos de producto y lavar con abundante agua durante 15 minutos. Buscar atención médica.",
      inhalacion: "Llevar a un lugar ventilado. Si hay molestias, buscar atención médica.",
      ingestion: "NO provocar el vómito. Enjuagar la boca y llamar al ECU 911 o al CIATOX (1800 836 366)."
    },
    almacenamiento: ["En su envase original, muy bien cerrado: absorbe la humedad.", "Bajo llave y fuera del alcance de los niños.", "Separado de los ácidos."],
    video: "accidentes"
  },

  // ---------- Equipos de protección ----------
  mandil: {
    descripcion: "Mandil impermeable con la marca P&C que protege la ropa y la piel de salpicaduras al manipular productos de limpieza.",
    usos: ["Preparación de diluciones", "Limpieza con productos de la línea fuerte", "Lavado de vajilla y superficies"],
    especificaciones: { "Material": "PVC impermeable", "Ajuste": "Cuello y cintura regulables", "Talla": "Única" },
    cuidados: ["Enjuagar con agua después de cada uso.", "Secar a la sombra.", "Reemplazar si presenta cortes o rasgaduras."],
    recomendadoPara: ["muriatico", "destapacanerias", "desengrasante"]
  },
  guantes: {
    descripcion: "Guantes de nitrilo reutilizables, resistentes a la mayoría de químicos de limpieza y con superficie antideslizante.",
    usos: ["Uso de desinfectantes y detergentes", "Preparación de diluciones", "Limpieza de baños y cocinas"],
    especificaciones: { "Material": "Nitrilo, libre de látex", "Largo": "33 cm (protege el antebrazo)", "Tallas": "S, M y L" },
    cuidados: ["Lavar con agua y jabón con los guantes puestos antes de quitarlos.", "Secar al revés.", "Reemplazar si tienen agujeros o se ponen rígidos."],
    recomendadoPara: ["hipoclorito", "amonio", "muriatico"]
  },
  overol: {
    descripcion: "Overol de protección de cuerpo completo con capucha, para trabajos con exposición a salpicaduras o polvo.",
    usos: ["Limpieza industrial", "Aplicación de productos en grandes áreas", "Trabajos de desinfección"],
    especificaciones: { "Material": "Polipropileno laminado", "Cierre": "Cremallera frontal", "Tallas": "M y L" },
    cuidados: ["Uso limitado: desechar si se contamina con producto concentrado.", "Guardar en lugar seco."],
    recomendadoPara: ["amonio", "muriatico"]
  },
  gafas: {
    descripcion: "Gafas de seguridad de policarbonato que protegen los ojos de salpicaduras y vapores.",
    usos: ["Manipulación de ácidos y productos corrosivos", "Preparación de diluciones", "Limpieza sobre la altura de la cabeza"],
    especificaciones: { "Material": "Policarbonato antiempañante", "Protección": "Frontal y lateral", "Talla": "Única, ajustable" },
    cuidados: ["Lavar con agua y jabón neutro.", "Secar con paño suave para no rayarlas.", "Guardar en su funda."],
    recomendadoPara: ["muriatico", "destapacanerias", "hipoclorito"]
  },
  gorro: {
    descripcion: "Gorros desechables que mantienen el cabello recogido y protegido durante la limpieza.",
    usos: ["Limpieza en cocinas y áreas de alimentos", "Trabajos de desinfección"],
    especificaciones: { "Material": "Polipropileno no tejido", "Contenido": "10 unidades", "Ajuste": "Elástico" },
    cuidados: ["Uso único: desechar después de cada jornada."],
    recomendadoPara: ["amonio", "hipoclorito"]
  },
  botas: {
    descripcion: "Botas de caucho impermeables y antideslizantes para trabajar en pisos mojados o con productos químicos.",
    usos: ["Lavado de pisos con abundante agua", "Limpieza de patios, garajes y baños"],
    especificaciones: { "Material": "Caucho natural", "Suela": "Antideslizante", "Tallas": "38, 40 y 42" },
    cuidados: ["Enjuagar con agua después de usar.", "Secar a la sombra, boca abajo."],
    recomendadoPara: ["muriatico", "desengrasante"]
  }
};

// Significado de cada pictograma de peligro (se usa en las fichas y en Educación)
const PICTOGRAMAS = {
  inflamable: { nombre: "Inflamable", significado: "Puede encenderse con facilidad cerca del fuego, chispas o calor." },
  corrosivo: { nombre: "Corrosivo", significado: "Puede quemar la piel, dañar los ojos y corroer metales." },
  irritante: { nombre: "Irritante / nocivo", significado: "Puede irritar la piel, los ojos o las vías respiratorias." },
  toxico: { nombre: "Tóxico", significado: "Puede causar intoxicación grave incluso en pequeñas cantidades." },
  salud: { nombre: "Peligro para la salud", significado: "Puede causar daños a largo plazo en órganos o al respirar." },
  ambiente: { nombre: "Peligro para el medio ambiente", significado: "Es dañino para peces, plantas y el agua. No verter en ríos ni suelos." },
  comburente: { nombre: "Comburente", significado: "Puede avivar un incendio o provocar que otros materiales ardan." },
  explosivo: { nombre: "Explosivo", significado: "Puede explotar por golpes, calor o fricción." },
  gas: { nombre: "Gas a presión", significado: "Envase con gas comprimido que puede estallar si se calienta." }
};
