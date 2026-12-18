export type CategoriaId = "plantas" | "suelo" | "agua";

export type CalculadoraTipo =
  | "roya"
  | "broca"
  | "lluvia"
  | "sombra"
  | "acequia";

export type ClimaEtiqueta =
  | "Calor intenso"
  | "Viento fuerte"
  | "Déficit hídrico"
  | "Lluvia intensa"
  | "Humedad / Plagas"
  | "Granizo";

export interface PasoProcedimiento {
  numero: string;
  titulo: string;
  detalle: string;
}

export interface Practica {
  codigo: string;
  titulo: string;
  categoria: CategoriaId;
  subcategoria: string;
  imagen: string;
  pieIlustracion: string;
  queEs: string;
  tomarEnCuenta: string;
  implementacion: string;
  procedimiento: PasoProcedimiento[];
  beneficiosEconomicos: string;
  costos: string;
  relacionadas: string[];
  etiquetasClima: ClimaEtiqueta[];
  calculadora?: CalculadoraTipo;
}

export interface CategoriaMeta {
  id: CategoriaId;
  nombre: string;
  nombreCorto: string;
  descripcion: string;
  badgeClass: string;
  accentHex: string;
}

export const CATEGORIAS: Record<CategoriaId, CategoriaMeta> = {
  plantas: {
    id: "plantas",
    nombre: "Manejo y cuidado de plantas",
    nombreCorto: "Plantas",
    descripcion:
      "Desde la aclimatación en vivero y regulación de sombra hasta cortinas rompevientos, recuperación por granizo y control integrado de broca y roya.",
    badgeClass:
      "bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-300",
    accentHex: "#10b981",
  },
  suelo: {
    id: "suelo",
    nombre: "Manejo del suelo",
    nombreCorto: "Suelo",
    descripcion:
      "Obras de conservación en ladera (barreras vivas, muertas y acequias), coberturas para retener humedad y fertilización guiada por análisis.",
    badgeClass:
      "bg-amber-500/15 text-amber-800 border-amber-500/30 dark:text-amber-300",
    accentHex: "#f59e0b",
  },
  agua: {
    id: "agua",
    nombre: "Gestión del agua",
    nombreCorto: "Agua",
    descripcion:
      "Captación en techos, ordenamiento de escorrentía en reservorios o línea clave y riego localizado por goteo para la época seca.",
    badgeClass:
      "bg-sky-500/15 text-sky-700 border-sky-500/30 dark:text-sky-300",
    accentHex: "#0ea5e9",
  },
};

export interface PasoUsoFinca {
  paso: string;
  titulo: string;
  descripcion: string;
}

export const COMO_USARLO: PasoUsoFinca[] = [
  {
    paso: "01",
    titulo: "Observe antes de elegir",
    descripcion:
      "Recorra la parcela y ubique dónde aparece el problema. Si el agua deja surcos o arrastra tierra ladera abajo, consulte las barreras vivas (M09). Si hay frutos perforados y quiere comprobar si es broca, revise la ficha M06 antes de decidir cómo manejarla.",
  },
  {
    paso: "02",
    titulo: "Empiece en un área manejable",
    descripcion:
      "Revise cuándo conviene aplicar la medida, qué materiales necesita y cuánto trabajo exigirá. Si va a probarla por primera vez, elija un tramo o sector que pueda atender y compare su comportamiento con el resto de la parcela.",
  },
  {
    paso: "03",
    titulo: "Revise antes de ampliar",
    descripcion:
      "Anote qué cambió después de la labor. Vuelva al mismo sitio tras la lluvia o al finalizar el período seco, según la práctica. Si hace falta diseñar una obra, dimensionar el riego o confirmar un diagnóstico, revise el caso con el equipo técnico de COOSAJO.",
  },
];

export interface SintomaDiagnostico {
  id: string;
  sintoma: string;
  detalle: string;
  etiqueta: ClimaEtiqueta;
  practicasRecomendadas: string[];
}

export const SINTOMAS_DIAGNOSTICO: SintomaDiagnostico[] = [
  {
    id: "erosion",
    sintoma: "El agua deja surcos o arrastra tierra ladera abajo",
    detalle:
      "Señales de escorrentía fuerte, raíces expuestas o acumulación de sedimento tras lluvias.",
    etiqueta: "Lluvia intensa",
    practicasRecomendadas: ["M09", "M15", "M16"],
  },
  {
    id: "viento",
    sintoma: "Ramas quebradas y caída de frutos en bordes expuestos",
    detalle:
      "Daño recurrente por ráfagas de viento frío o seco en sectores altos de Olopa y Esquipulas.",
    etiqueta: "Viento fuerte",
    practicasRecomendadas: ["M04", "M03"],
  },
  {
    id: "calor-sol",
    sintoma: "Sol intenso, estrés térmico o cafetal recién renovado",
    detalle:
      "Plántulas recién salidas de vivero o lotes con claros expuestos que pierden humedad rápido.",
    etiqueta: "Calor intenso",
    practicasRecomendadas: ["M01", "M02", "M03", "M10"],
  },
  {
    id: "sequia",
    sintoma: "Falta de agua para vivero o plantas jóvenes en época seca",
    detalle:
      "Suelo descubierto que se seca rápido o necesidad de asegurar riego de apoyo localizado.",
    etiqueta: "Déficit hídrico",
    practicasRecomendadas: ["M12", "M13", "M14", "M10"],
  },
  {
    id: "broca",
    sintoma: "Frutos perforados al cierre de la cosecha",
    detalle:
      "Posible presencia de broca del café; requiere repase, trampeo y muestreo antes de aplicar bioinsumo.",
    etiqueta: "Humedad / Plagas",
    practicasRecomendadas: ["M06"],
  },
  {
    id: "roya-danos",
    sintoma: "Polvo anaranjado en el envés o lesiones en hojas y frutos",
    detalle:
      "Síntomas compatibles con roya, antracnosis u otros daños focalizados en el lote.",
    etiqueta: "Humedad / Plagas",
    practicasRecomendadas: ["M07", "M08", "M03"],
  },
  {
    id: "granizo",
    sintoma: "Daños en hojas, brotes y ramas tras caída de granizo",
    detalle:
      "Evaluación para distinguir tejido recuperable mediante poda selectiva de plantas a reponer.",
    etiqueta: "Granizo",
    practicasRecomendadas: ["M05", "M08"],
  },
  {
    id: "nutricion",
    sintoma: "Dudas sobre qué fertilizante aplicar o baja respuesta del lote",
    detalle:
      "Planificación basada en análisis de suelo, pendiente, edad del cafeto y humedad.",
    etiqueta: "Calor intenso",
    practicasRecomendadas: ["M11", "M10"],
  },
];

export const PRACTICAS: Practica[] = [
  {
    codigo: "M01",
    titulo: "Aclimatación gradual de plántulas",
    categoria: "plantas",
    subcategoria: "Vivero",
    imagen: "/images/practicas/m01.jpg",
    pieIlustracion: "Apertura parcial de la malla en el vivero.",
    queEs:
      "La aclimatación prepara el cafeto para pasar de la sombra del vivero a la luz, el viento y la temperatura del lote. Se aumenta la exposición por etapas y se mantiene la humedad necesaria para que la planta llegue al trasplante en buenas condiciones.",
    tomarEnCuenta:
      "Inicie en la etapa final del vivero con plantas sanas, enraizadas y con destino definido. Observe si el cafetal joven tendrá sombra y agua de apoyo. En lotes calientes o expuestos, ajuste el ritmo según la respuesta de las plantas. Si se retrasa la lluvia o aparecen señales de estrés, mantenga temporalmente la protección y reevalúe la fecha de salida.",
    implementacion:
      "Malla de sombra que pueda abrirse por secciones, regadera o riego, etiquetas y cuaderno. Anote origen, fecha y destino de cada grupo. En viveros que buscan mayor desarrollo radicular puede evaluarse una bolsa de 15 cm de ancho × 25 cm de profundidad. Esta variante requiere más sustrato, espacio y capacidad de traslado.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Seleccione las plantas",
        detalle:
          "Revise tallo y follaje. Observe una muestra del lote para verificar raíces bien distribuidas y sin deformaciones. Aparte las plantas débiles o con lesiones para su evaluación.",
      },
      {
        numero: "02",
        titulo: "Ajuste la malla por secciones",
        detalle:
          "Abra una parte y observe la respuesta antes de ampliar la exposición. Si las plantas conservan su vigor y el sustrato mantiene humedad, avance gradualmente.",
      },
      {
        numero: "03",
        titulo: "Compruebe la humedad",
        detalle:
          "Revise el sustrato en bolsas de sectores distintos. Ajuste el riego cuando empiece a secarse y verifique que el agua drene. Una bolsa encharcada exige revisar el drenaje.",
      },
      {
        numero: "04",
        titulo: "Responda a señales de estrés",
        detalle:
          "Si persiste la marchitez o aparecen quemaduras, suspenda el aumento de luz. Restablezca parte de la sombra, revise el riego y espere a que las plantas se recuperen.",
      },
      {
        numero: "05",
        titulo: "Prepare la salida",
        detalle:
          "Cuente las plantas aptas, etiquete el lote y proteja el follaje y las bolsas durante la carga. Coordine el trasplante cuando las lluvias hayan humedecido el suelo (M02).",
      },
      {
        numero: "06",
        titulo: "Verifique en campo",
        detalle:
          "Anote cuántas plantas se trasplantaron y cuántas siguen vivas al final del primer período seco. Compare grupos de fecha y condiciones similares antes de ajustar el manejo del vivero.",
      },
    ],
    beneficiosEconomicos:
      "Un mayor prendimiento puede reducir la compra de plantas y los jornales de resiembra. Evalúe el ahorro multiplicando las reposiciones evitadas por el costo local de una planta puesta en campo. Compare lotes con condiciones similares.",
    costos:
      "Presupueste jornales de selección, ajuste de malla y riego. Si compra malla, cotícela por m². Si usa bolsas profundas, calcule el costo por bolsa, el volumen adicional de sustrato y el traslado por viaje. Divida el gasto total entre las plantas aclimatadas para estimar el costo unitario.",
    relacionadas: ["M02", "M12"],
    etiquetasClima: ["Calor intenso", "Viento fuerte"],
  },
  {
    codigo: "M02",
    titulo: "Establecimiento del cafetal con árboles de sombra",
    categoria: "plantas",
    subcategoria: "Plantado",
    imagen: "/images/practicas/m02.jpg",
    pieIlustracion: "Marcación de puntos para árboles de sombra.",
    queEs:
      "Es la preparación de un lote de café con árboles que le den protección contra el sol intenso y el calor. En una renovación, se conserva la sombra útil, se plantan árboles en los claros y se coordina el trasplante del café con el inicio efectivo de las lluvias.",
    tomarEnCuenta:
      "Ubique los árboles existentes y el banano donde esté asociado al café. Al elegir la especie, revise el tamaño de copa adulta, cuánto follaje conserva en época seca y cuánta poda requiere. Evite concentrar árboles donde ya hay poca ventilación. Si se puede anticipar la renovación, establezca la sombra un año antes. Donde los árboles aún sean pequeños, valore aprovechar la sombra temporal disponible.",
    implementacion:
      "Croquis, cinta métrica, estacas, azadón y plantas sanas. Considere chalum, cushín o cuje (Inga spp.), madrecacao (Gliricidia sepium) y pito (Erythrina spp.). El tamaño de la copa adulta orienta la distancia. Las referencias son 8 × 8, 10 × 10, 12 × 12 o 15 × 15 m. A 10 × 10 m caben cerca de 100 puntos por hectárea en un trazado regular sin árboles existentes.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Recorra y dibuje el lote",
        detalle:
          "Marque las hileras de café, los árboles, los claros y los pasos de trabajo. Identifique los sectores con mayor exposición al sol.",
      },
      {
        numero: "02",
        titulo: "Seleccione las especies",
        detalle:
          "Considere las que ya crecen bien en fincas similares. Defina si cada árbol aportará sombra permanente, fruta o leña, según sus condiciones de manejo.",
      },
      {
        numero: "03",
        titulo: "Mida y estaque",
        detalle:
          "Marque los sitios que necesitan sombra. Coloque las estacas en las hileras del café y deje libres los pasos. Cuente los puntos marcados para calcular cuántas plantas necesita.",
      },
      {
        numero: "04",
        titulo: "Siembre al inicio de las lluvias",
        detalle:
          "Prepare el hoyo según el tamaño del pilón. Mantenga la tierra unida a las raíces y deje el cuello de la planta a nivel del suelo. Use enmiendas según la especie y la condición del suelo.",
      },
      {
        numero: "05",
        titulo: "Trasplante el café por lotes",
        detalle:
          "Compruebe que el suelo esté húmedo en la zona de raíces. Escalone el trasplante cuando la lluvia sea irregular o el agua de apoyo sea limitada.",
      },
      {
        numero: "06",
        titulo: "Revise el prendimiento",
        detalle:
          "Marque las fallas, revise qué las causó y reponga cuando haya humedad. Observe el crecimiento de los árboles y programe la formación de sus copas (M03).",
      },
    ],
    beneficiosEconomicos:
      "Una sombra bien distribuida puede reducir la necesidad de riego en fincas que riegan. Las especies de uso múltiple pueden aportar fruta, leña o productos para venta. Estime esos beneficios según el tiempo que tardan en producir y los costos de manejo.",
    costos:
      "Multiplique los puntos de siembra por el precio de cada planta. Sume transporte por viaje, trazado y siembra por jornal e insumos por la cantidad utilizada. Considere mano de obra para cuidar los árboles jóvenes y una partida de reposición según las pérdidas que observe.",
    relacionadas: ["M01", "M03"],
    etiquetasClima: ["Calor intenso", "Déficit hídrico"],
    calculadora: "sombra",
  },
  {
    codigo: "M03",
    titulo: "Regulación de la sombra del cafetal",
    categoria: "plantas",
    subcategoria: "Cuidado de plantas",
    imagen: "/images/practicas/m03.jpg",
    pieIlustracion: "Poda selectiva desde el suelo con serrucho de pértiga.",
    queEs:
      "Consiste en ajustar la cantidad y distribución de sombra en un cafetal establecido. La poda de formación dirige el crecimiento de los árboles jóvenes. El aclareo de ramas en árboles ya formados permite que entren luz y aire sin quitar la protección que necesita el café.",
    tomarEnCuenta:
      "Recorra el lote antes de cortar. Identifique dónde se juntan las copas, dónde la sombra es baja o densa y qué cafetos quedan muy expuestos. Priorice aclareos en los sectores cerrados y conserve sombra en los sectores calientes. Tenga en cuenta la especie y la altura del cafeto. Haga los ajustes por etapas para poder observar la respuesta.",
    implementacion:
      "Croquis o registro del lote, cinta para marcar y serrucho de poda. Use serrucho con pértiga o podadora telescópica para ramas accesibles desde el suelo. Organice la zona de caída y mantenga a otras personas fuera de ella. Encargue a personal capacitado los cortes altos, pesados o difíciles.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Marque el árbol y el objetivo",
        detalle:
          "Indique si necesita levantar ramas bajas, abrir luz entre copas o formar un árbol joven. Deje sin intervención los sectores que ya combinan sombra y ventilación.",
      },
      {
        numero: "02",
        titulo: "Haga primero la limpieza",
        detalle:
          "Retire ramas secas, rotas o enfermas que se puedan alcanzar de forma segura. Organice el trabajo para proteger los cafetos bajo la copa.",
      },
      {
        numero: "03",
        titulo: "Forme el árbol joven",
        detalle:
          "Seleccione la guía más vertical y vigorosa. Identifique la rama permanente más baja y conserve las ramas que formarán la copa. Mantenga las ramas temporales que aún aportan protección.",
      },
      {
        numero: "04",
        titulo: "Aclare la copa existente",
        detalle:
          "Seleccione las ramas que más se cruzan o cierran el paso de luz. Haga cortes selectivos y deje ramas suficientes para conservar la forma del árbol y la sombra del lote.",
      },
      {
        numero: "05",
        titulo: "Maneje los residuos",
        detalle:
          "Retire las ramas que bloqueen pasos o queden sobre los cafetos. Aproveche el material vegetal sano para cobertura donde sea apropiado (M10).",
      },
      {
        numero: "06",
        titulo: "Compruebe el resultado",
        detalle:
          "Vuelva a los puntos marcados y revise si hay luz distribuida y paso de aire. Si aparecen claros muy expuestos, detenga la poda en ese sector y observe la respuesta del cafetal.",
      },
    ],
    beneficiosEconomicos:
      "Formar los árboles desde jóvenes puede reducir la frecuencia de podas mayores y los jornales de mantenimiento. Registre por lote las horas de trabajo y el número de árboles atendidos para comparar el costo entre intervenciones.",
    costos:
      "Estime jornales para revisar, podar y retirar ramas. Incluya afilado, alquiler o compra de herramientas y servicio técnico para cortes especiales. Divida el costo total entre los árboles intervenidos si quiere comparar el costo de manejo por árbol.",
    relacionadas: ["M02", "M10", "M07"],
    etiquetasClima: ["Calor intenso", "Humedad / Plagas"],
  },
  {
    codigo: "M04",
    titulo: "Establecimiento de cortinas rompevientos vivas",
    categoria: "plantas",
    subcategoria: "Cuidado de plantas",
    imagen: "/images/practicas/m04.jpg",
    pieIlustracion: "Cortina viva en el borde expuesto del cafetal.",
    queEs:
      "Una cortina rompevientos es una franja de árboles o arbustos que reduce la fuerza del viento antes de que llegue al cafetal. Protege los bordes expuestos y ayuda a reducir el quiebre de ramas, la caída de frutos y la pérdida de humedad.",
    tomarEnCuenta:
      "Ubique los sitios donde el daño se repite y averigüe de qué dirección viene el viento durante los meses críticos. La cortina debe dejar pasar parte del aire. Evalúe el espacio que ocupará de adulta, la sombra sobre el café y la competencia por agua, especialmente en laderas secas.",
    implementacion:
      "Croquis del lote, cinta métrica, estacas, azadón, plantas sanas, agua y una herramienta de poda. Café y Clima menciona ciprés y copalchi como opciones en Guatemala. Elija con asistencia técnica según exposición, suelo, tamaño adulto y disponibilidad de plantas adaptadas.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Recorra los bordes",
        detalle:
          "Identifique ramas quebradas, caída de frutos y lugares por donde entra el viento. Registre la dirección dominante en un croquis.",
      },
      {
        numero: "02",
        titulo: "Trace la cortina",
        detalle:
          "Marque una franja que intercepte el viento, generalmente en sentido perpendicular, y aproveche la vegetación existente que cumpla la función.",
      },
      {
        numero: "03",
        titulo: "Defina el arreglo",
        detalle:
          "Ajuste la separación y las hileras a la especie y su tamaño adulto. Combine alturas si hay espacio y deje acceso para mantener la franja.",
      },
      {
        numero: "04",
        titulo: "Siembre con humedad",
        detalle:
          "Establezca las plantas al inicio efectivo de las lluvias. Proteja las plantas nuevas y marque dónde será necesario reponer.",
      },
      {
        numero: "05",
        titulo: "Mantenga continuidad",
        detalle:
          "Reponga las fallas y pode de forma selectiva para conservar una barrera permeable. Controle las ramas que invaden las calles del café.",
      },
      {
        numero: "06",
        titulo: "Revise después de un viento fuerte",
        detalle:
          "Compare el daño en el tramo protegido y en los bordes expuestos. Identifique los huecos por donde sigue entrando el viento.",
      },
    ],
    beneficiosEconomicos:
      "Puede reducir pérdidas por daño a ramas y frutos y disminuir reposiciones en áreas jóvenes. Compare daños y labores de recuperación entre sectores del mismo lote.",
    costos:
      "Cuente plantas por tramo. Cotice por unidad y sume trazado, siembra, protección, reposición y poda por jornal. Registre por separado el costo de establecer y el de mantener cada tramo.",
    relacionadas: ["M02", "M03"],
    etiquetasClima: ["Viento fuerte", "Déficit hídrico"],
  },
  {
    codigo: "M05",
    titulo: "Evaluación y recuperación del cafetal después de granizo",
    categoria: "plantas",
    subcategoria: "Cuidado de plantas",
    imagen: "/images/practicas/m05.jpg",
    pieIlustracion: "Revisión de daño en hojas y ramas tras el granizo.",
    queEs:
      "Es una revisión del daño después de una granizada para decidir qué plantas pueden recuperarse, cuáles requieren poda selectiva y en qué casos hace falta reponer. Las lesiones pueden afectar brotes, ramas, hojas y frutos.",
    tomarEnCuenta:
      "El aspecto del lote justo después del evento solo da una primera indicación. Revise qué parte de la planta queda viva y observe la recuperación antes de decidir cortes amplios. Considere edad, vigor, carga y capacidad de rebrote. Si el daño es generalizado o aparecen lesiones que avanzan, solicite revisión técnica.",
    implementacion:
      "Croquis o registro del lote, cinta para marcar, teléfono para fotografías y tijera o serrucho de poda en buen estado. Prepare equipo de limpieza de herramientas según la recomendación técnica de la cooperativa.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Delimite el daño",
        detalle:
          "Recorra los sectores más y menos expuestos. Anote la fecha, el lote y los órganos afectados. Tome fotos de plantas representativas.",
      },
      {
        numero: "02",
        titulo: "Distinga daños",
        detalle:
          "Separe ramas quebradas, heridas superficiales y tallos con daño grave. Revise si quedan hojas sanas, yemas y ramas capaces de sostener el rebrote.",
      },
      {
        numero: "03",
        titulo: "Marque la decisión",
        detalle:
          "Identifique plantas para observar, para poda selectiva o para evaluación de reposición. Aplique el mismo criterio en cada recorrido.",
      },
      {
        numero: "04",
        titulo: "Retire el tejido perdido",
        detalle:
          "Pode ramas quebradas o tejido inviable según el diagnóstico. Conserve las partes sanas que sostienen la recuperación. Limpie las herramientas al pasar entre focos.",
      },
      {
        numero: "05",
        titulo: "Acompañe el rebrote",
        detalle:
          "Mantenga el suelo protegido y revise agua y nutrición del lote con la cooperativa. Registre el avance de los síntomas o la aparición de brotes.",
      },
      {
        numero: "06",
        titulo: "Evalúe de nuevo",
        detalle:
          "Vuelva a las plantas marcadas. Si la recuperación es insuficiente, defina la rehabilitación o reposición con el técnico de COOSAJO.",
      },
    ],
    beneficiosEconomicos:
      "La recuperación selectiva puede ahorrar plantas y jornales cuando el tejido viable permite conservar parte del cafetal. Use el registro de daño para comparar el costo de recuperar y reponer.",
    costos:
      "Presupueste la inspección, poda y manejo de residuos por jornal. Agregue herramientas y plantas solo donde hagan falta. Separe las labores inmediatas de las que se decidan al observar el rebrote.",
    relacionadas: ["M08", "M10"],
    etiquetasClima: ["Granizo"],
  },
  {
    codigo: "M06",
    titulo: "Manejo integrado de la broca con trampas y control biológico",
    categoria: "plantas",
    subcategoria: "Manejo integrado de plagas y enfermedades",
    imagen: "/images/practicas/m06.jpg",
    pieIlustracion: "Trampa con difusor colgada entre las ramas del cafeto.",
    queEs:
      "Combina tres labores: retirar frutos donde se reproduce la broca, capturar insectos en vuelo con trampas y, cuando el muestreo lo justifique, aplicar el bioinsumo agroecológico a base de Beauveria bassiana.",
    tomarEnCuenta:
      "Organice el repase y el trampeo al cierre de la cosecha. Use las capturas para identificar períodos de vuelo y el muestreo de frutos para medir infestación. Decida el uso de Beauveria con COOSAJO según el estado del fruto, la exposición de la broca y la formulación disponible.",
    implementacion:
      "Recipiente de cosecha, botella reutilizada con abertura lateral, alambre, difusor con atrayente comercial, líquido de captura y registro. Para control biológico, use una formulación autorizada para café y broca, un equipo calibrado y la protección indicada en la etiqueta.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Coseche y repase",
        detalle:
          "Recoja los frutos maduros y remanentes de plantas y suelo. Retire los frutos brocados y manéjelos según la orientación de COOSAJO para evitar la dispersión.",
      },
      {
        numero: "02",
        titulo: "Arme la trampa",
        detalle:
          "Use una botella con ventana lateral. Fije el difusor dentro de la abertura y coloque el líquido de captura en el fondo. Mantenga separado el atrayente del líquido.",
      },
      {
        numero: "03",
        titulo: "Instale y registre",
        detalle:
          "Anacafé recomienda iniciar a fin de cosecha, a unos 1.5 m, con la abertura hacia la calle. Use 12 trampas por manzana como referencia inicial y numere cada una.",
      },
      {
        numero: "04",
        titulo: "Dé mantenimiento",
        detalle:
          "Cada dos semanas cuente las capturas por trampa, limpie, cambie el líquido y reponga el cebo según la etiqueta. Registre las capturas por fecha.",
      },
      {
        numero: "05",
        titulo: "Muestree frutos",
        detalle:
          "Tome una muestra representativa por lote, cuente los frutos brocados y divida ese número entre el total revisado. Multiplique por 100 para obtener el porcentaje.",
      },
      {
        numero: "06",
        titulo: "Aplique Beauveria si procede",
        detalle:
          "Con el técnico, confirme si la broca aún está expuesta cerca de la entrada del fruto. Aplique la dosis, el método y las precauciones de la etiqueta. Repita el muestreo para evaluar el resultado.",
      },
    ],
    beneficiosEconomicos:
      "Las labores combinadas pueden reducir pérdidas de grano comercializable. Compare el porcentaje de frutos brocados y, si puede, el volumen rechazado por lote entre ciclos.",
    costos:
      "Calcule botellas, difusores y cargas de cebo por unidad. Sume jornales de repase, revisión y muestreo, y, si se aplica, el costo del bioinsumo, equipo y mano de obra.",
    relacionadas: ["M07", "M08"],
    etiquetasClima: ["Humedad / Plagas", "Calor intenso"],
    calculadora: "broca",
  },
  {
    codigo: "M07",
    titulo: "Monitoreo de la incidencia de roya por lote",
    categoria: "plantas",
    subcategoria: "Manejo integrado de plagas y enfermedades",
    imagen: "/images/practicas/m07.jpg",
    pieIlustracion: "Observación del envés de la hoja para reconocer la roya.",
    queEs:
      "Consiste en observar hojas de una muestra del cafetal y calcular cuántas tienen síntomas de roya. La incidencia permite seguir la evolución por lote y decidir cuándo pedir asistencia o ajustar el manejo.",
    tomarEnCuenta:
      "Muestree por separado lotes con variedades, edades o condiciones de sombra distintas. Use el mismo método y puntos comparables. Observe las hojas por ambas caras. El polvo anaranjado en el envés es una señal útil que debe distinguirse de otras manchas.",
    implementacion:
      "Croquis, cuaderno o Coffee Cloud, lápiz y teléfono para fotografías. Acorde con el equipo técnico un recorrido y número de plantas y hojas por evaluación. Use siempre el mismo criterio de selección.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Identifique el lote",
        detalle:
          "Anote fecha, variedad y condición de sombra. Registre cambios de manejo o eventos recientes que puedan influir en los resultados.",
      },
      {
        numero: "02",
        titulo: "Recorra puntos representativos",
        detalle:
          "Distribuya las observaciones dentro del lote. Evite evaluar solo el borde, una zona sana o el foco más afectado.",
      },
      {
        numero: "03",
        titulo: "Revise y cuente hojas",
        detalle:
          "Observe ambos lados de las hojas seleccionadas. Registre cuántas revisó y cuántas presentan síntomas compatibles con roya.",
      },
      {
        numero: "04",
        titulo: "Calcule la incidencia",
        detalle:
          "Divida las hojas con síntomas entre las hojas revisadas y multiplique por 100. Si 8 de 80 hojas tienen síntomas, la incidencia es 10 %.",
      },
      {
        numero: "05",
        titulo: "Compare con el registro anterior",
        detalle:
          "Revise si la incidencia cambia y en qué sectores. Observe ventilación, sombra, estado nutricional y susceptibilidad de la variedad.",
      },
      {
        numero: "06",
        titulo: "Ajuste el manejo",
        detalle:
          "Si la incidencia aumenta o hay dudas sobre los síntomas, solicite revisión técnica. Vuelva a muestrear y anote cuándo y qué acción se tomó.",
      },
    ],
    beneficiosEconomicos:
      "Detectar cambios a tiempo permite concentrar visitas y labores donde hay mayor necesidad. Registre el costo de las intervenciones y si el problema se extendió entre observaciones.",
    costos:
      "Considere tiempo de recorrido y registro por lote, materiales básicos y apoyo técnico cuando haga falta. Use el registro en papel o una aplicación según los recursos disponibles.",
    relacionadas: ["M03", "M08"],
    etiquetasClima: ["Humedad / Plagas"],
    calculadora: "roya",
  },
  {
    codigo: "M08",
    titulo: "Diagnóstico y manejo focalizado de daños en el cafeto",
    categoria: "plantas",
    subcategoria: "Manejo integrado de plagas y enfermedades",
    imagen: "/images/practicas/m08.jpg",
    pieIlustracion: "Inspección de síntomas en una rama con frutos.",
    queEs:
      "Es la revisión de focos con lesiones en hojas, brotes, ramas o frutos para identificar la causa antes de intervenir. Algunas lesiones pueden ser compatibles con antracnosis, pero también pueden tener otros orígenes.",
    tomarEnCuenta:
      "Distinga el órgano afectado y observe si el daño está aislado o se extiende por el lote. Revise antecedentes de lluvia, calor, granizo y podas. Si el tejido afectado aumenta, el daño se repite o los síntomas se confunden, solicite diagnóstico técnico.",
    implementacion:
      "Croquis, etiquetas, teléfono o cámara y un registro por lote. Use guantes y recipiente para muestras solo cuando el técnico indique qué material recolectar y cómo enviarlo. Prepare herramientas limpias para labores sanitarias autorizadas.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Localice los focos",
        detalle:
          "Marque cuántas plantas muestran lesiones, dónde están y cómo se distribuyen. Incluya en la revisión plantas vecinas sin síntomas.",
      },
      {
        numero: "02",
        titulo: "Describa el daño",
        detalle:
          "Identifique el órgano, color y forma de la lesión. Observe si hay secamiento, caída de frutos o muerte de brotes.",
      },
      {
        numero: "03",
        titulo: "Registre evidencias",
        detalle:
          "Tome una foto de la planta completa y otra de la lesión. Anote variedad, edad, fecha de aparición y labores o eventos recientes.",
      },
      {
        numero: "04",
        titulo: "Confirme la causa",
        detalle:
          "Comparta el registro con COOSAJO. Si solicitan muestras, recolecte y rotule según la indicación del técnico.",
      },
      {
        numero: "05",
        titulo: "Maneje el foco",
        detalle:
          "Aplique la intervención definida según el diagnóstico. Si procede una poda sanitaria, separe el material afectado y limpie herramientas al cambiar de foco.",
      },
      {
        numero: "06",
        titulo: "Haga seguimiento",
        detalle:
          "Vuelva a las plantas marcadas. Anote si aparecen nuevas lesiones y si el daño se extiende, disminuye o permanece en el mismo sitio.",
      },
    ],
    beneficiosEconomicos:
      "El diagnóstico orienta el gasto hacia el foco y la causa del daño. Puede evitar labores o insumos innecesarios en otros sectores y reducir pérdidas de tejido productivo.",
    costos:
      "Incluya jornales de recorrido y seguimiento. Presupueste transporte o análisis de muestras si se requiere. Añada insumos y mano de obra según el manejo confirmado para el foco.",
    relacionadas: ["M05", "M07"],
    etiquetasClima: ["Humedad / Plagas", "Granizo"],
  },
  {
    codigo: "M09",
    titulo: "Establecimiento de barreras vivas en curvas a nivel",
    categoria: "suelo",
    subcategoria: "Protección del suelo",
    imagen: "/images/practicas/m09.jpg",
    pieIlustracion: "Franjas vegetales en contorno sobre una ladera.",
    queEs:
      "Una barrera viva es una franja de plantas sembradas a nivel en una ladera. Reduce la velocidad del agua superficial y retiene parte del suelo y los residuos que arrastra la lluvia.",
    tomarEnCuenta:
      "Priorice laderas con surcos de erosión, raíces expuestas o depósitos de sedimento. Observe por dónde circula el agua después de llover. Ajuste la separación de las barreras a la pendiente y al riesgo de erosión. Si el flujo se concentra o el terreno es inestable, revise el trazado y las salidas de agua con asistencia técnica.",
    implementacion:
      "Nivel en A o de manguera, estacas, azadón, cinta métrica y material vegetativo. Use especies que formen una franja densa y toleren el manejo, como vetiver o zacate limón donde estén adaptados. Acuerde con COOSAJO la separación y la especie para el lote.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Lea la ladera",
        detalle:
          "Dibuje pendiente, surcos, entradas y salidas de agua. Señale los tramos de mayor arrastre y los pasos que debe conservar.",
      },
      {
        numero: "02",
        titulo: "Compruebe el nivel",
        detalle:
          "Calibre el nivel en A en el terreno. Marque el punto medio de las lecturas al invertir sus patas sobre los mismos apoyos.",
      },
      {
        numero: "03",
        titulo: "Marque el contorno",
        detalle:
          "Desde una estaca inicial, ubique el siguiente punto a la misma altura. Repita hasta completar la línea y revise los quiebres.",
      },
      {
        numero: "04",
        titulo: "Establezca la franja",
        detalle:
          "Siembre al inicio de las lluvias con la separación adecuada para que la barrera cierre. Proteja la línea de pisoteo y marque sus extremos.",
      },
      {
        numero: "05",
        titulo: "Reponga y recorte",
        detalle:
          "Cierre los huecos con plantas nuevas. Pode según la especie para evitar competencia o sombra excesiva y mantenga el material sano como cobertura cuando convenga.",
      },
      {
        numero: "06",
        titulo: "Revise tras las lluvias",
        detalle:
          "Observe continuidad de la franja, surcos nuevos y acumulación de sedimentos. Registre metros establecidos y metros que siguen funcionales.",
      },
    ],
    beneficiosEconomicos:
      "Retener suelo y materia orgánica puede disminuir las labores de reparación y la pérdida de fertilidad en la ladera. Registre los tramos que dejan de requerir reparación repetida.",
    costos:
      "Cuente metros a establecer. Cotice plantas o esquejes por unidad, estacas y jornales de trazado, siembra y reposición. Calcule el costo total dividido por metros de barrera establecidos.",
    relacionadas: ["M15", "M16", "M10"],
    etiquetasClima: ["Lluvia intensa"],
  },
  {
    codigo: "M10",
    titulo: "Acolchado orgánico y manejo de coberturas vivas",
    categoria: "suelo",
    subcategoria: "Protección del suelo",
    imagen: "/images/practicas/m10.jpg",
    pieIlustracion: "Acolchado alrededor del cafeto, con el cuello despejado.",
    queEs:
      "El acolchado protege el suelo con hojas, rastrojo o material vegetal cortado. Una cobertura viva lo protege con plantas de porte bajo manejadas entre las hileras. Ambas reducen el impacto de la lluvia sobre el suelo descubierto.",
    tomarEnCuenta:
      "Priorice las zonas desnudas y los cafetales que pierden humedad con rapidez. En lotes jóvenes o secos, revise si la cobertura viva compite por agua y deje espacio libre alrededor del tallo. Evite usar material con semillas que puedan invadir el lote o residuos afectados que puedan propagar un problema sanitario.",
    implementacion:
      "Hojarasca, restos sanos de poda u otra biomasa disponible. Para coberturas vivas, seleccione una especie de baja competencia con orientación técnica. Use machete o tijera para el recorte, canasto y registro de área.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Identifique suelo expuesto",
        detalle:
          "Recorra hileras y calles. Marque dónde se seca el suelo o se observan costras, surcos y salpicaduras.",
      },
      {
        numero: "02",
        titulo: "Elija el tipo de cobertura",
        detalle:
          "Use acolchado donde disponga de biomasa y el déficit de agua sea alto. Evalúe coberturas vivas donde pueda mantenerlas bajas y controladas.",
      },
      {
        numero: "03",
        titulo: "Distribuya el acolchado",
        detalle:
          "Extienda el material sobre suelo húmedo y cúbralo de forma pareja. Deje libre el cuello del cafeto y mantenga los pasos de trabajo.",
      },
      {
        numero: "04",
        titulo: "Maneje la cobertura viva",
        detalle:
          "Establézcala en las calles y recórtela antes de que invada la zona del cafeto o compita por agua. Aproveche residuos sanos como acolchado.",
      },
      {
        numero: "05",
        titulo: "Ajuste según la humedad",
        detalle:
          "Si la cobertura viva consume demasiada agua, reduzca su área o use biomasa seca. Reponga el acolchado al quedar expuestas partes del suelo.",
      },
      {
        numero: "06",
        titulo: "Registre la evolución",
        detalle:
          "Anote el área cubierta y observe cuánto suelo queda protegido tras las lluvias y durante la época seca.",
      },
    ],
    beneficiosEconomicos:
      "La cobertura puede reducir la evaporación, el arrastre de suelo y algunas labores de control de malezas. Compare los jornales que exige mantenerla con los que demandaba el suelo descubierto.",
    costos:
      "Estime costos de obtener, cortar, trasladar y distribuir biomasa o plantas. Registre mano de obra de mantenimiento y calcule el costo por área cubierta.",
    relacionadas: ["M03", "M09", "M11"],
    etiquetasClima: ["Calor intenso", "Déficit hídrico", "Lluvia intensa"],
  },
  {
    codigo: "M15",
    titulo: "Acequias de ladera",
    categoria: "suelo",
    subcategoria: "Protección del suelo",
    imagen: "/images/practicas/m15.jpg",
    pieIlustracion: "Acequia que atraviesa la ladera entre hileras de café.",
    queEs:
      "Son canales poco profundos que cruzan la ladera para interceptar el agua que escurre por la superficie. Una acequia a desnivel conduce el exceso hacia una salida protegida. Una acequia a nivel favorece la infiltración donde el suelo puede recibir el agua. La elección depende de la parcela.",
    tomarEnCuenta:
      "Recorra el cafetal después de llover. Observe dónde se forman surcos, de dónde llega el agua y hacia dónde sale. Si hay suelo saturado, laderas inestables o flujo concentrado, pida una evaluación técnica. Antes de excavar una acequia a desnivel, acuerde un punto de descarga que resista el flujo y proteja los terrenos vecinos.",
    implementacion:
      "Nivel en A calibrado o nivel de manguera, cinta, estacas, cuerda, pala y piocha. Para acequias a desnivel, la guía PASOLAC usa entre 0.5 y 1 % como referencia de caída longitudinal, equivalente a 5–10 cm por cada 10 m. Valide el desnivel, ancho, profundidad y separación con el técnico según la pendiente, el suelo y el agua que recibe el tramo.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Ubique la escorrentía",
        detalle:
          "Dibuje la parcela y marque por dónde entra el agua, dónde se erosiona el suelo y dónde podría descargar sin causar daño.",
      },
      {
        numero: "02",
        titulo: "Defina el tipo y la salida",
        detalle:
          "Con el técnico, confirme si conviene infiltrar o conducir el excedente. Prepare y proteja la descarga antes de conectar el canal.",
      },
      {
        numero: "03",
        titulo: "Trace el recorrido",
        detalle:
          "Marque con estacas una línea transversal a la ladera. Verifique la caída hacia la salida cuando corresponda y corrija puntos bajos donde podría desbordarse.",
      },
      {
        numero: "04",
        titulo: "Abra la acequia",
        detalle:
          "Trabaje por tramos y dé forma trapezoidal a la sección definida. Mantenga el fondo regular y disponga la tierra extraída donde pueda estabilizarla.",
      },
      {
        numero: "05",
        titulo: "Proteja los bordes",
        detalle:
          "Cubra el suelo removido. Si es viable, establezca una barrera viva en el borde superior para retener sedimento antes de que llegue al canal (M09).",
      },
      {
        numero: "06",
        titulo: "Revise después de llover",
        detalle:
          "Retire sedimento y ramas. Compruebe el fondo y la salida. Si hay rebalse, socavación o un surco nuevo, solicite un ajuste del trazado o de la descarga.",
      },
    ],
    beneficiosEconomicos:
      "Puede reducir las reparaciones de surcos y pasos al controlar por dónde circula el agua. Compare los puntos con erosión antes y después de las lluvias y anote los jornales de limpieza.",
    costos:
      "Mida la longitud y presupueste trazado, excavación y limpieza por jornal. Sume la protección de la descarga y la cobertura de bordes. Divida el costo de establecimiento entre los metros terminados.",
    relacionadas: ["M09", "M16", "M13"],
    etiquetasClima: ["Lluvia intensa"],
    calculadora: "acequia",
  },
  {
    codigo: "M16",
    titulo: "Barreras muertas de piedra",
    categoria: "suelo",
    subcategoria: "Protección del suelo",
    imagen: "/images/practicas/m16.jpg",
    pieIlustracion: "Barrera baja de piedra en curva a nivel.",
    queEs:
      "Son hileras bajas y continuas de piedra colocadas en curvas a nivel. Frenan la escorrentía y retienen sedimento en la parte alta de la barrera. El suelo retenido puede formar, poco a poco, una superficie menos inclinada entre barreras.",
    tomarEnCuenta:
      "Considere la práctica cuando haya piedras disponibles en la parcela y se observe arrastre de suelo entre hileras. La separación entre barreras depende de la pendiente y del suelo. En sitios donde se acumula agua, se forman cárcavas o llega un flujo concentrado, revise el drenaje con el equipo técnico antes de definir el trazado.",
    implementacion:
      "Nivel en A o de manguera, cinta, estacas, pala, piocha y piedras de varios tamaños. Separe las más grandes y planas para la base. La guía PASOLAC propone, para su ejemplo, una zanja de base de unos 13 cm de profundidad por 25–38 cm de ancho. Ajuste esas dimensiones al terreno y al tamaño de las piedras.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Reconozca la ladera",
        detalle:
          "Localice tramos con raíces expuestas, surcos o sedimento acumulado. Mantenga libres los pasos de trabajo y revise por dónde sale el agua.",
      },
      {
        numero: "02",
        titulo: "Trace la curva a nivel",
        detalle:
          "Marque con estacas puntos de igual altura a través de la pendiente. Revise el trazado antes de abrir la base.",
      },
      {
        numero: "03",
        titulo: "Prepare el asiento",
        detalle:
          "Abra una zanja poco profunda sobre la línea marcada y coloque las piedras grandes y planas bien asentadas en el suelo.",
      },
      {
        numero: "04",
        titulo: "Arme la barrera",
        detalle:
          "Ajuste piedras pequeñas entre las grandes para evitar que se muevan. Mantenga la base más ancha que la parte alta y cierre huecos grandes por donde se concentre el agua.",
      },
      {
        numero: "05",
        titulo: "Proteja los bordes",
        detalle:
          "Sostenga la continuidad en los extremos. Si el lote lo permite, combine la barrera con una franja viva o con cobertura para proteger el suelo aledaño (M09 y M10).",
      },
      {
        numero: "06",
        titulo: "Revise y repare",
        detalle:
          "Después de lluvias fuertes corrija piedras sueltas, socavación y escapes de agua. Cuando el sedimento se acerque al borde superior, evalúe si conviene elevar o complementar la barrera.",
      },
    ],
    beneficiosEconomicos:
      "Conserva suelo fértil en el cafetal y puede reducir las reparaciones por erosión. Mida los metros que siguen estables y observe si disminuyen los surcos debajo de la barrera.",
    costos:
      "Estime jornales de trazado, preparación de la base, recolección, acarreo y armado. Incluya reparación y transporte cuando hagan falta. Pruebe un tramo y use su costo por metro para estimar la obra completa.",
    relacionadas: ["M09", "M10", "M15"],
    etiquetasClima: ["Lluvia intensa"],
  },
  {
    codigo: "M11",
    titulo: "Fertilización basada en análisis de suelo y humedad",
    categoria: "suelo",
    subcategoria: "Gestión de nutrientes",
    imagen: "/images/practicas/m11.jpg",
    pieIlustracion: "Toma de una submuestra con barreno y cubeta limpia.",
    queEs:
      "Consiste en tomar una muestra representativa del suelo, interpretar el resultado y ajustar qué aplicar, cuánto y en qué momento. La edad del cafeto, su carga productiva y la humedad del lote orientan el programa.",
    tomarEnCuenta:
      "Separe lotes que difieran en suelo, pendiente, edad o manejo. Tome las muestras antes de aplicar fertilizantes o enmiendas. La profundidad, cantidad de submuestras y momento de muestreo deben seguir el protocolo del laboratorio o del equipo técnico.",
    implementacion:
      "Croquis, pala limpia o barreno, cubeta limpia sin residuos de insumos, bolsas, etiquetas y registro de finca. Para aplicar, use equipo de medición y protección según el insumo. Pida al laboratorio su protocolo antes de salir al campo.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Divida por lotes",
        detalle:
          "Dibuje áreas homogéneas y anote variedad, edad, labores previas y producción cuando disponga del dato.",
      },
      {
        numero: "02",
        titulo: "Tome submuestras",
        detalle:
          "Recorra en zigzag. Retire la hojarasca del punto sin quitar suelo y tome tierra a la profundidad acordada. Evite puntos atípicos, caminos y sitios de acumulación de abono.",
      },
      {
        numero: "03",
        titulo: "Mezcle y rotule",
        detalle:
          "Combine en la cubeta la tierra de un mismo lote. Envíe la porción que pida el laboratorio y rotule finca, lote, profundidad y fecha.",
      },
      {
        numero: "04",
        titulo: "Defina el programa",
        detalle:
          "Con COOSAJO interprete los resultados y acuerde por lote el producto, dosis y fraccionamiento. Decida el encalado solo si el análisis lo justifica.",
      },
      {
        numero: "05",
        titulo: "Aplique con humedad suficiente",
        detalle:
          "Verifique que el suelo esté húmedo y evite aplicar ante lluvias intensas. Distribuya según la recomendación para la zona de raíces activas, sin concentrar el insumo junto al tallo.",
      },
      {
        numero: "06",
        titulo: "Registre y revise",
        detalle:
          "Anote producto, cantidad, fecha, área y condición de humedad. Observe la respuesta del cultivo y use el registro al actualizar el programa.",
      },
    ],
    beneficiosEconomicos:
      "El análisis permite enfocar el gasto en los nutrientes que necesita el lote y ajustar el momento para aprovechar mejor la aplicación. Registre el costo por área y la respuesta del cafetal.",
    costos:
      "Incluya muestreo por jornal, análisis por muestra, transporte, insumos por unidad de compra y aplicación por jornal. Estime el costo por lote con la dosis definida.",
    relacionadas: ["M10", "M09"],
    etiquetasClima: ["Lluvia intensa", "Déficit hídrico"],
  },
  {
    codigo: "M12",
    titulo: "Captación de lluvia desde techos con tanque",
    categoria: "agua",
    subcategoria: "Suministro de agua",
    imagen: "/images/practicas/m12.jpg",
    pieIlustracion: "Canaleta y bajante conectadas a un tanque cubierto.",
    queEs:
      "Recoge agua que cae sobre un techo y la conduce a un tanque para uso productivo posterior. Puede abastecer parte del riego del vivero o el agua de apoyo para plantas nuevas cuando disminuyen las lluvias.",
    tomarEnCuenta:
      "Revise superficie útil, estado del techo, lluvias disponibles y demanda del vivero o el lote. Ubique el tanque sobre una base firme y defina por dónde saldrá el excedente sin causar erosión. Esta ficha se refiere al uso productivo del agua captada.",
    implementacion:
      "Cinta métrica, canaletas, bajantes, malla para hojas, dispositivo para desviar las primeras aguas, tanque tapado, llave y salida de rebalse. Para estimar, 1 mm de lluvia sobre 1 m² aporta 1 litro antes de descontar pérdidas.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Mida la captación",
        detalle:
          "Use el área horizontal del techo que realmente descarga hacia la canaleta. Anote dimensiones y descarte sectores que drenan por otro lado.",
      },
      {
        numero: "02",
        titulo: "Estime la oferta",
        detalle:
          "Multiplique área en m² por lluvia en mm y por el coeficiente de captación del tipo de techo. Por ejemplo, 40 m² × 50 mm × 0.8 equivalen a 1,600 litros estimados.",
      },
      {
        numero: "03",
        titulo: "Calcule la demanda",
        detalle:
          "Anote cuántos litros se usan por día y por cuántos días se requiere reserva. Compare oferta y demanda para elegir la capacidad útil del tanque.",
      },
      {
        numero: "04",
        titulo: "Instale y verifique",
        detalle:
          "Fije canaletas y bajantes, coloque la malla y el desvío inicial. Conecte el tanque cubierto, la salida de servicio y el rebalse.",
      },
      {
        numero: "05",
        titulo: "Revise la primera lluvia",
        detalle:
          "Verifique fugas, desviación inicial, llenado y salida del excedente. Ajuste las uniones y corrija cualquier erosión junto a la base.",
      },
      {
        numero: "06",
        titulo: "Mantenga el sistema",
        detalle:
          "Limpie techo, canaletas y mallas. Revise la tapa y registre el agua disponible y su uso durante la época seca.",
      },
    ],
    beneficiosEconomicos:
      "Puede reducir compras o traslados de agua para riego de apoyo. Compare litros realmente aprovechados y viajes evitados durante los períodos secos.",
    costos:
      "Cotice canaleta y tubería por metro, tanque por capacidad, accesorios por unidad y base e instalación por jornal. Incluya limpieza y repuestos.",
    relacionadas: ["M01", "M14", "M13"],
    etiquetasClima: ["Déficit hídrico", "Lluvia intensa"],
    calculadora: "lluvia",
  },
  {
    codigo: "M13",
    titulo: "Manejo de escorrentía y almacenamiento en reservorios",
    categoria: "agua",
    subcategoria: "Suministro de agua",
    imagen: "/images/practicas/m13.jpg",
    pieIlustracion: "Reservorio de finca para almacenar agua de lluvia.",
    queEs:
      "Ordena el agua que corre sobre el lote. La línea clave es una opción de diseño para distribuir e infiltrar escorrentía cuando el sitio lo permite. Un reservorio almacena parte de esa agua para uso posterior. Cada alternativa requiere evaluar el terreno.",
    tomarEnCuenta:
      "Recorra el lote después de llover. Identifique concentraciones de agua, puntos de erosión, saturación o deslizamiento y usos aguas abajo. La ubicación, capacidad y salidas se definen con diseño técnico antes de mover tierra. Evite dirigir caudales hacia taludes inestables o hacia terrenos vecinos.",
    implementacion:
      "Croquis, cinta, registro de lluvias y fotos. Lleve al equipo técnico información de áreas que aportan agua, suelo, pendiente, consumo y acceso. Los materiales de captación, impermeabilización y rebalse se determinan con el diseño.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Mapee el flujo",
        detalle:
          "Marque de dónde viene el agua, por dónde baja y dónde sale. Identifique caminos y otros puntos que concentran escorrentía.",
      },
      {
        numero: "02",
        titulo: "Ubique zonas sensibles",
        detalle:
          "Documente suelos saturados, deslizamientos, cauces y predios aguas abajo. Indique dónde el agua ya provoca daños.",
      },
      {
        numero: "03",
        titulo: "Defina el propósito",
        detalle:
          "Si se busca repartir agua e infiltrar, solicite evaluación de línea clave. Si se necesita reserva para riego, solicite evaluación de un reservorio.",
      },
      {
        numero: "04",
        titulo: "Compare oferta y demanda",
        detalle:
          "Estime con el técnico el área aportante y el volumen aprovechable frente al consumo. Considere pérdidas e intervalos secos.",
      },
      {
        numero: "05",
        titulo: "Exija un diseño de obra",
        detalle:
          "El diseño debe resolver estabilidad, entrada, sedimentos, capacidad útil y rebalse seguro. Aclare responsabilidades y acceso para mantenimiento antes de construir.",
      },
      {
        numero: "06",
        titulo: "Inspeccione en operación",
        detalle:
          "Revise entradas, rebalse, erosión y sedimentos tras lluvias fuertes. Registre agua disponible y programe limpieza o correcciones.",
      },
    ],
    beneficiosEconomicos:
      "El agua almacenada puede reducir pérdidas de plantas en época seca y costos de abastecimiento. Compare el volumen aprovechable y la demanda real con el costo de instalación y mantenimiento.",
    costos:
      "Presupueste evaluación, diseño, movimiento de tierra, impermeabilización, entrada, sedimentación y rebalse. Incluya mantenimiento. Para comparar opciones, use costo por m³ de capacidad útil.",
    relacionadas: ["M12", "M14", "M15"],
    etiquetasClima: ["Lluvia intensa", "Déficit hídrico"],
  },
  {
    codigo: "M14",
    titulo: "Riego suplementario localizado por goteo",
    categoria: "agua",
    subcategoria: "Sistemas de riego",
    imagen: "/images/practicas/m14.jpg",
    pieIlustracion: "Línea de goteo tendida en la hilera de café.",
    queEs:
      "Lleva agua a la zona de raíces en períodos de déficit. Se usa para apoyar viveros, cafetales jóvenes o sectores priorizados durante la época seca.",
    tomarEnCuenta:
      "Mida el suministro que realmente puede usar en época seca. Considere suelo, pendiente, etapa del café y área a regar. El riego por gravedad requiere suficiente desnivel y presión compatible con los emisores.",
    implementacion:
      "Fuente o tanque, filtro, tubería, válvulas, laterales, goteros, recipiente graduado y reloj. Dimensione sectores y presión con el equipo técnico de COOSAJO.",
    procedimiento: [
      {
        numero: "01",
        titulo: "Mida la oferta",
        detalle:
          "Registre litros disponibles por día y en qué períodos puede usar la fuente. Priorice el área que podrá atender regularmente.",
      },
      {
        numero: "02",
        titulo: "Diseñe e instale por sectores",
        detalle:
          "Con apoyo técnico, defina tuberías y emisores según caudal y desnivel. Coloque el filtro y pruebe conexiones y extremos.",
      },
      {
        numero: "03",
        titulo: "Compruebe la entrega",
        detalle:
          "Recoja agua durante el mismo tiempo en goteros al inicio y al final de varias líneas. Si hay diferencias grandes, revise filtro, presión y obstrucciones.",
      },
      {
        numero: "04",
        titulo: "Ajuste y mantenga",
        detalle:
          "Programe el riego según humedad del suelo y necesidad del café. Limpie filtro y líneas y registre fecha, duración y sectores atendidos.",
      },
    ],
    beneficiosEconomicos:
      "Puede reducir pérdidas de plantas jóvenes y concentrar el agua en el área priorizada. Evalúe litros usados y supervivencia durante el período seco.",
    costos:
      "Cotice diseño, filtro, válvulas, tubería por metro, emisores por unidad e instalación. Incluya energía si se bombea, limpieza y repuestos.",
    relacionadas: ["M12", "M13", "M01"],
    etiquetasClima: ["Déficit hídrico", "Calor intenso"],
  },
];

export const FUENTES_TECNICAS = [
  {
    titulo: "Documentos del proyecto",
    detalle:
      "Plan de Adaptación del Café de COOSAJO, diagnóstico de Olopa y Esquipulas, y síntesis técnicas de CATIE y PROTCAFES.",
  },
  {
    titulo: "Café y Clima",
    detalle:
      "Herramientas 101 (árboles en asocio), 102 (bolsas profundas) y 105 (trampas).",
  },
  {
    titulo: "Manuales de campo",
    detalle:
      "Manual de BPAs (ficha 13 para sombra), manual de almácigo de HELVETAS y Guía práctica de Caficultura Sostenible y Regenerativa (CATIE, ICAFE y GIZ).",
  },
  {
    titulo: "Anacafé",
    detalle:
      "Guía de Rentabilidad Sustentable. Guía de trampas (2023) y boletín de manejo integrado de broca (2025).",
  },
  {
    titulo: "Manejo de suelo y agua",
    detalle:
      "PASOLAC, Guía de conservación de suelos y agua (OF-1, OF-4 y OF-5), Manual Coffee Cloud y guía de captación de lluvia (OPS, 2004).",
  },
];
