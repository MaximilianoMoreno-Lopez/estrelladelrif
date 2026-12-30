// Fichas de los proyectos de Estrella del Rif.
//
// Todo el contenido de este fichero procede de los formularios de solicitud
// aprobados en la convocatoria 2026 (dos en la ronda 1 y dos en la ronda 2) de Erasmus+ Juventud
// (agencia nacional ES02 - INJUVE) y del PIF 2026 de la asociacion. No se
// inventa ni se redondea nada: si un dato no esta en esos documentos, no esta
// aqui.
//
// Dos cosas que a proposito NO se publican, siguiendo la practica de los repos
// hermanos:
//
//  1. El identificador del formulario de solicitud y cualquier numero PRN. Son
//     datos del expediente, no informacion publica.
//  2. Los importes de la subvencion en la ficha del proyecto. Van agregados en
//     /transparencia/, que es donde tienen sentido y donde se leen junto al
//     resto de la informacion economica de la asociacion.
//
// El KA154 se aprobo con un ajuste de la Agencia Nacional (convenio
// 2026-1-ES02-KA154-YOU-000395885, presupuesto version 0003, 10/07/2026): la
// duracion baja de 10 a 8 meses, se elimina la actividad A1 de Valencia y se
// mantiene el encuentro A2 de Madrid por su vinculo con el Ayuntamiento de Getafe, con 20
// participantes con movilidad, 10 de ellos con menos oportunidades. Esta ficha
// recoge ya el proyecto ajustado, no el de la solicitud. Las fechas y el lugar del
// foro (1-4 de diciembre de 2026, Albergue Los Batanes de Rascafria) salen del
// infopack del encuentro de noviembre de 2026, que cambia lo previsto en Getafe.

// Texto visible de cada estado. 'aprobado' es concedido y sin empezar.
export const ETIQUETA_ESTADO = {
  aprobado: 'Aprobado',
  activo: 'En marcha',
  finalizado: 'Finalizado',
} as const;

export interface Actividad {
  id: string;
  tipo: string;
  titulo: string;
  lugar: string;
  fechas?: string;
  duracion: string;
  participantes: string;
  // Ruta del infopack dentro de public/, sin base: la ficha le pone el prefijo.
  infopack?: string;
  // true cuando la actividad ya se ha hecho: la ficha la marca como «Celebrada».
  celebrada?: boolean;
  descripcion: string;
}

export interface Fase {
  mes: string;
  titulo: string;
  objetivo: string;
  hitos: string[];
}

export interface Socio {
  nombre: string;
  tipo: string;
  pais: string;
}

export interface Proyecto {
  slug: string;
  titulo: string;
  tituloCorto: string;
  tituloEn?: string;
  acronimo?: string;
  programa: string;
  accion: string;
  convocatoria: string;
  agencia: string;
  inicio: string;
  fin: string;
  fechasLabel: string;
  duracion: string;
  estado: 'aprobado' | 'activo' | 'finalizado';
  ambito: string;
  badge: string;
  badgeColor: string;
  resumen: string;
  problema: string[];
  objetivoGeneral: string;
  objetivosEspecificos: string[];
  destinatarios: string[];
  temas: string[];
  actividades: Actividad[];
  fases: Fase[];
  socios: Socio[];
  resultados: string[];
  impacto: { ambito: string; texto: string }[];
  orden: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// KA154-YOU · Actividades de participacion juvenil
// ─────────────────────────────────────────────────────────────────────────────

export const democraciaSinBarreras: Proyecto = {
  slug: 'democracia-sin-barreras',
  titulo:
    'Democracia sin barreras: jóvenes construyendo una participación política inclusiva',
  tituloCorto: 'Democracia sin barreras',
  tituloEn:
    'Democracy without barriers: young people building inclusive political participation',
  acronimo: 'D-Win',
  programa: 'Erasmus+ Juventud',
  accion: 'KA154-YOU · Actividades de participación juvenil',
  convocatoria: 'Convocatoria 2026, ronda 1',
  agencia: 'INJUVE — Agencia Nacional Española de la Juventud (ES02)',
  inicio: '2026-08-01',
  fin: '2027-03-31',
  fechasLabel: 'Agosto de 2026 – marzo de 2027',
  duracion: '8 meses',
  estado: 'activo',
  ambito: 'Nacional, con un encuentro presencial en Rascafría (Madrid)',
  badge: 'KA154 · Participación juvenil',
  badgeColor: 'terracota',
  resumen:
    'Promover una participación democrática activa, accesible e inclusiva de la ' +
    'juventud, con atención especial a las y los jóvenes con discapacidad, en la ' +
    'vida política y cívica a nivel local y regional. El proyecto responde a la ' +
    'necesidad de reducir las barreras físicas, comunicativas, cognitivas y ' +
    'actitudinales que limitan el ejercicio de los derechos políticos.',
  problema: [
    'El proyecto nace de la experiencia directa de una persona joven con discapacidad que ha vivido en primera persona las barreras existentes para participar en la vida política y democrática.',
    'A pesar de los avances normativos, muchos jóvenes con discapacidad siguen encontrando dificultades para acceder a información comprensible, participar en procesos municipales o regionales, influir en la toma de decisiones o verse representados en los procesos democráticos.',
    'Las entidades participantes han identificado la necesidad de contar con metodologías prácticas de participación política inclusiva y materiales accesibles y reutilizables que puedan integrarse en su trabajo habitual.',
    'Las administraciones locales y regionales suelen carecer de herramientas operativas que garanticen que los procesos de participación juvenil sean accesibles.',
  ],
  objetivoGeneral:
    'Promover una participación democrática sin barreras, en la que jóvenes con y ' +
    'sin discapacidad, partiendo de la experiencia vivida y del conocimiento ' +
    'práctico, construyan conjuntamente espacios, herramientas y propuestas que ' +
    'impulsen una participación política plenamente inclusiva, accesible y ' +
    'representativa en sus comunidades.',
  objetivosEspecificos: [
    'Identificar y visibilizar las barreras que dificultan que los jóvenes con discapacidad participen en la vida política, promoviendo la sensibilización de la juventud y de la sociedad.',
    'Fortalecer las competencias cívicas y democráticas de los jóvenes, especialmente en comunicación accesible, alfabetización mediática, diseño inclusivo de actividades, participación informada y activismo accesible.',
    'Fomentar el trabajo conjunto entre organizaciones juveniles, asociaciones de personas con discapacidad y autoridades públicas para crear entornos de participación política más abiertos y accesibles.',
  ],
  destinatarios: [
    '30 jóvenes de entre 18 y 30 años participan de forma directa en todas las actividades: 15 con discapacidad y 15 sin discapacidad.',
    'Proceden de entidades juveniles generales y de organizaciones de personas con discapacidad.',
    'Un grupo más amplio se implica mediante encuestas, talleres locales y campañas digitales, con un alcance previsto de entre 200 y 500 jóvenes.',
    'Otras entidades juveniles y sociales y responsables públicos participan en los espacios de diálogo y en la difusión de las propuestas accesibles.',
  ],
  temas: [
    'Discapacidad y accesibilidad',
    'Participación democrática',
    'Inclusión y diversidad',
  ],
  actividades: [
    {
      id: 'YPEVM02',
      tipo: 'Encuentro presencial con movilidad',
      titulo: 'Foro por la democracia inclusiva',
      lugar: 'Albergue Juvenil Los Batanes, Rascafría (Madrid)',
      fechas: 'Del 1 al 4 de diciembre de 2026',
      duracion: '4 días',
      infopack: '/docs/d-win-infopack-foro.pdf',
      celebrada: true,
      participantes: '20 participantes con movilidad desde los territorios de las entidades socias, 10 de ellos con menos oportunidades',
      descripcion:
        'Aplica todo lo aprendido para diseñar propuestas políticas accesibles y ' +
        'presentarlas en un foro final. Incluye el «Mapa de la participación», la ' +
        'sesión «Del diálogo a la incidencia», el taller «Tu ciudad, tú decides», la ' +
        'simulación «El ayuntamiento inclusivo», el taller «Comunica tu propuesta», el ' +
        'laboratorio «Accesibilizar un proceso democrático real» y la feria de ' +
        'propuestas accesibles.',
    },
    {
      id: 'YPEVO03',
      tipo: 'Evento de participación juvenil sin movilidad',
      titulo: 'Escuela ciudadana online',
      lugar: 'En línea',
      duracion: '21 días',
      participantes: '30 participantes, 15 de ellos con menos oportunidades',
      descripcion:
        'Microcursos con personas expertas en inclusión y buenas prácticas para ' +
        'reforzar las competencias cívicas y democráticas. Completamente accesible y en ' +
        'formato flexible: vídeos cortos adaptados, textos en lectura fácil, infografías ' +
        'accesibles y cuestionarios sencillos de comprensión. Temas previstos: democracia ' +
        'accesible y derechos políticos, funcionamiento de la política local, herramientas ' +
        'de participación y comunicación política inclusiva.',
    },
    {
      id: 'YPEVO04',
      tipo: 'Evento de participación juvenil sin movilidad',
      titulo: 'Observatorio Juvenil de Barreras y Soluciones',
      lugar: 'En línea y en los territorios de las entidades socias',
      duracion: '21 días',
      participantes: '40 participantes, 20 de ellos con menos oportunidades',
      descripcion:
        'Recogida y análisis participativo de políticas, procesos y proyectos ya ' +
        'existentes relacionados con participación democrática e inclusión. A partir de ' +
        'esa evidencia, los equipos mixtos de jóvenes con y sin discapacidad identifican ' +
        'barreras concretas y codiseñan soluciones aplicables. Cada caso se documenta en ' +
        'una ficha accesible con la medida, la barrera que elimina, el tipo de ' +
        'accesibilidad y los pasos de implementación, para que ayuntamientos y entidades ' +
        'puedan reutilizarla.',
    },
  ],
  fases: [
    {
      mes: 'Mes 1',
      titulo: 'Acuerdos y puesta en marcha',
      objetivo: 'Dejar el marco de trabajo cerrado antes de la primera actividad.',
      hitos: [
        'Acuerdos de partenariado por escrito y calendario de entregables',
        'Compromisos de calidad y salvaguarda, protección de datos y requisitos de accesibilidad',
        'Creación de los canales de trabajo, comunicación y organización del consorcio',
      ],
    },
    {
      mes: 'Mes 2',
      titulo: 'Reto cívico inclusivo',
      objetivo:
        'Contrastar la teoría con la práctica evaluando la accesibilidad de un pleno real.',
      hitos: [
        'Asistencia presencial u online a un pleno municipal o regional',
        'Evaluación de la accesibilidad física, comunicativa, digital, cognitiva y del trato',
      ],
    },
    {
      mes: 'Mes 3',
      titulo: 'Talleres locales «Tu democracia cotidiana»',
      objetivo: 'Llevar el aprendizaje al territorio de cada entidad socia.',
      hitos: [
        'Sesión abierta en cada territorio conducida por los propios jóvenes',
        'Explicación de qué es la participación política, qué barreras hay y qué soluciones existen',
      ],
    },
    {
      mes: 'Mes 4',
      titulo: 'Observatorio Juvenil de Barreras y Soluciones',
      objetivo:
        'Convertir la evidencia recogida en recomendaciones listas para implementar.',
      hitos: [
        'Recogida y análisis participativo de medidas ya existentes',
        'Fichas accesibles elaboradas por equipos mixtos',
        'Conjunto de recomendaciones reutilizables por entidades y administraciones',
      ],
    },
    {
      mes: 'Mes 5',
      titulo: 'Escuela ciudadana online',
      objetivo:
        'Reforzar competencias cívicas y democráticas en un formato sin barreras.',
      hitos: [
        'Microcursos accesibles con personas expertas',
        'Materiales en lectura fácil, vídeo adaptado e infografía accesible',
      ],
    },
    {
      mes: 'Mes 6',
      titulo: 'Encuentro presencial en Rascafría',
      objetivo:
        'Diseñar propuestas políticas accesibles y presentarlas en el foro final.',
      hitos: [
        'Foro por la democracia inclusiva',
        'Simulación «El ayuntamiento inclusivo» con propuesta trasladable a los ayuntamientos',
        'Checklist accesible de participación y hoja de ruta de incidencia',
      ],
    },
    {
      mes: 'Mes 7',
      titulo: 'Campañas «Tu voz cuenta»',
      objetivo: 'Sacar el mensaje del grupo y llevarlo a la comunidad.',
      hitos: [
        'Cada asociación lanza una campaña sobre inclusión en la vida política',
        'Formato accesible e híbrido: presencial y digital',
      ],
    },
    {
      mes: 'Mes 8',
      titulo: 'Cierre, transferencia y red',
      objetivo: 'Dejar los resultados documentados, accesibles y reutilizables, y que el trabajo continúe cuando el proyecto termine.',
      hitos: [
        'Primera reunión anual de la Red de asociaciones por la participación inclusiva',
        'Informe final accesible con la evaluación del impacto',
        'Recopilación de materiales accesibles y propuestas finales',
        'Recomendaciones para municipios y consolidación de la red',
      ],
    },
  ],
  socios: [
    {
      nombre: 'Estrella del Rif',
      tipo: 'Organización solicitante y coordinadora · organización juvenil',
      pais: 'España (Melilla)',
    },
    {
      nombre: 'Federación de Asociaciones Jóvenes Europeístas de España',
      tipo: 'Organización socia · organización no gubernamental',
      pais: 'España',
    },
    {
      nombre: 'Asociación Talento para el Futuro',
      tipo: 'Organización socia · organización juvenil',
      pais: 'España',
    },
    {
      nombre: 'AEGEE Valencia',
      tipo: 'Organización socia · organización juvenil',
      pais: 'España',
    },
    {
      nombre:
        'Down España — Federación Española de Instituciones para el Síndrome de Down',
      tipo: 'Organización socia · fundación',
      pais: 'España',
    },
    {
      nombre: 'Asociación Juvenil Horizonte Rioja',
      tipo: 'Organización socia · organización no gubernamental',
      pais: 'España',
    },
    {
      nombre: 'Ayuntamiento de Getafe',
      tipo: 'Organización socia · organismo público local',
      pais: 'España',
    },
  ],
  resultados: [
    'Diario Político Inclusivo: herramienta digital accesible donde los participantes documentan su propio recorrido.',
    'Fichas accesibles del Observatorio Juvenil de Barreras y Soluciones, con recomendaciones listas para implementar.',
    'Checklist accesible de participación y hoja de ruta «Del diálogo a la incidencia».',
    'Propuestas ciudadanas accesibles trasladables a los ayuntamientos.',
    'Informe final accesible y Red de asociaciones por la participación inclusiva.',
  ],
  impacto: [
    {
      ambito: 'Jóvenes',
      texto:
        'Al menos el 80 % de los jóvenes participantes mejora sus competencias cívicas, democráticas y digitales. Un mínimo de 30 jóvenes con y sin discapacidad participa directamente en el diseño de propuestas ciudadanas accesibles y al menos 15 jóvenes con discapacidad asumen roles visibles y activos en los procesos de diálogo y simulación política.',
    },
    {
      ambito: 'Entidades',
      texto:
        'Se fortalece la capacidad de al menos 8 entidades para aplicar metodologías inclusivas, integrando materiales y herramientas accesibles en su trabajo habitual.',
    },
    {
      ambito: 'Comunidad',
      texto:
        'Las campañas y contenidos alcanzan al menos a 10.000 jóvenes y la encuesta recoge entre 200 y 500 respuestas. El impacto se mantiene con la consolidación de la red de asociaciones.',
    },
  ],
  orden: 1,
};

// ─────────────────────────────────────────────────────────────────────────────
// KA155-YOU · Accion de inclusion de DiscoverEU
// ─────────────────────────────────────────────────────────────────────────────

export const melillaIsEurope: Proyecto = {
  slug: 'melilla-is-europe',
  titulo: 'Melilla is Europe',
  tituloCorto: 'Melilla is Europe',
  programa: 'Erasmus+ Juventud',
  accion: 'KA155-YOU · Acción de inclusión de DiscoverEU',
  convocatoria: 'Convocatoria 2026, ronda 1',
  agencia: 'INJUVE — Agencia Nacional Española de la Juventud (ES02)',
  inicio: '2026-07-01',
  fin: '2027-06-30',
  fechasLabel: 'Julio de 2026 – junio de 2027',
  duracion: '12 meses',
  estado: 'activo',
  ambito: 'Melilla y viajes por Europa',
  badge: 'KA155 · DiscoverEU',
  badgeColor: 'turquesa',
  resumen:
    'Una experiencia de aprendizaje y viaje para 15 jóvenes de Melilla de 18 a 21 ' +
    'años, en tres grupos de viaje DiscoverEU y un itinerario de seguimiento de seis ' +
    'meses que convierte el aprendizaje del viaje en acciones cívicas y ' +
    'profesionales en la ciudad.',
  problema: [
    'Melilla es una región periférica de España en el norte de África, sin conexión terrestre con Europa, lo que condiciona las oportunidades educativas, profesionales y de movilidad de su juventud.',
    'España cerró 2025 con una tasa de desempleo juvenil del 23,4 %, 8,7 puntos por encima de la media de la UE y la tercera más alta de la Unión (Eurostat, 2026). En Melilla la realidad es más grave: la tasa superó el 58 % (El Faro de Melilla, 2025).',
    'España sigue en 2025 por encima de la media europea de población joven que ni estudia ni trabaja, con un 12,3 %, y Melilla es la región española con más jóvenes en esa situación, con un 18 % (El Faro de Melilla, 2025).',
    'Seis de cada diez jóvenes en España no se sienten representados en el sistema político de su país (Consejo de la Juventud de España, 2025).',
    'Muchos jóvenes de Melilla viven una crisis de identidad y se sienten periféricos respecto a lo que pasa en Europa y a las oportunidades europeas.',
  ],
  objetivoGeneral:
    'Empoderar a la juventud de Melilla a través de tres viajes grupales DiscoverEU ' +
    'y un itinerario de seguimiento de seis meses que transforma el aprendizaje del ' +
    'viaje en acción cívica y profesional en la ciudad.',
  objetivosEspecificos: [
    'Ofrecer a 15 jóvenes de Melilla de 18 a 21 años la oportunidad de explorar países europeos, entender sus raíces, reforzar su conexión con Europa y desarrollar competencias transversales para su futuro personal y profesional.',
    'Transformar su capacidad de encontrar soluciones para su futuro ampliando horizontes mediante actividades de reflexión, intercambio de conocimiento y visitas a entidades europeas de toma de decisiones.',
    'Dotarles de conocimiento, mentalidad emprendedora, herramientas e ideas para aumentar sus posibilidades profesionales y diversificar y mejorar su ciudad.',
    'Conectarles con los valores de la democracia y reforzar su ciudadanía europea mediante el contacto con culturas distintas y la creación de una red por Europa.',
    'Implicarles en entornos multiculturales para mejorar su comprensión, empatía y comunicación, favoreciendo su inclusión e integración.',
    'Elaborar el portfolio digital «Melilla is Europe» con el itinerario del viaje, el conocimiento recogido en las entidades visitadas y la experiencia compartida de los participantes.',
  ],
  destinatarios: [
    '15 jóvenes de Melilla de entre 18 y 21 años, repartidos en tres grupos de viaje de 5 participantes cada uno.',
    'Todos son jóvenes con menos oportunidades: muchos o todos viajan por primera vez o no tienen experiencia previa en movilidad europea.',
    'Afrontan barreras geográficas, económicas, sociales, culturales y educativas, agravadas por la lejanía de la ciudad.',
    'Cada grupo viaja acompañado de una persona de apoyo con perfil de trabajo con juventud.',
  ],
  temas: [
    'Inclusión de jóvenes con menos oportunidades',
    'Ciudadanía europea',
    'Empleabilidad y competencias transversales',
  ],
  actividades: [
    {
      id: 'DEUIN1',
      tipo: 'Viaje grupal DiscoverEU',
      titulo: 'Melilla is Europe I',
      lugar: 'Europa',
      duracion: '9 días de viaje',
      participantes: '5 participantes y 1 persona acompañante',
      descripcion:
        'Primer grupo de viaje. El itinerario se codefine con los participantes en ' +
        'torno a hitos fijos: visita al Parlamento Europeo, parlamentos nacionales, ' +
        'centros juveniles y museos de historia y cultura. Cada día incluye ' +
        'dinamizador conducido por los participantes, control diario, actividad ' +
        'principal, actividad de exploración de la ciudad, sesión de repaso y círculo ' +
        'final de reflexión.',
    },
    {
      id: 'DEUIN2',
      tipo: 'Viaje grupal DiscoverEU',
      titulo: 'Melilla is Europe II',
      lugar: 'Europa',
      duracion: '9 días de viaje',
      participantes: '5 participantes y 1 persona acompañante',
      descripcion:
        'Segundo grupo de viaje, con la misma estructura de aprendizaje: ciclo de ' +
        'Kolb (hacer, reflexionar, conceptualizar, aplicar), visitas de estudio, ' +
        'debates, intercambio entre iguales y talleres. Los contenidos de democracia y ' +
        'emprendimiento se apoyan en el Youth Participation Toolkit y en EntreComp.',
    },
    {
      id: 'DEUIN3',
      tipo: 'Viaje grupal DiscoverEU',
      titulo: 'Melilla is Europe III',
      lugar: 'Europa',
      duracion: '9 días de viaje',
      participantes: '5 participantes y 1 persona acompañante',
      descripcion:
        'Tercer grupo de viaje. Como en los dos anteriores, la actividad avanza de un ' +
        'acompañamiento alto al principio a una dinámica conducida por los propios ' +
        'participantes, para reforzar su toma de decisiones, responsabilidad, confianza ' +
        'y autonomía.',
    },
  ],
  fases: [
    {
      mes: 'Antes del viaje',
      titulo: 'Preparación',
      objetivo:
        'Que cada participante llegue al viaje preparado, seguro y con un plan de aprendizaje propio.',
      hitos: [
        'Sesiones preparatorias y actividades de cohesión de grupo',
        'Plan de aprendizaje individual a partir de la autoevaluación de competencias',
        'Apoyo lingüístico en inglés y atención a necesidades de aprendizaje',
        'Participación de los jóvenes en el diseño y la coordinación del itinerario',
        'Cuaderno de emergencia con contactos y sesión final de instrucciones',
      ],
    },
    {
      mes: 'Durante el viaje',
      titulo: 'Movilidad',
      objetivo:
        'Aprender viajando, con acompañamiento y con reflexión guiada cada día.',
      hitos: [
        'Visitas de estudio al Parlamento Europeo y a entidades europeas de participación',
        'Sistema de parejas de apoyo, controles diarios y círculos de reflexión',
        'Al menos una actividad de educación no formal diaria facilitada por la persona acompañante',
        'Temas de aprendizaje: democracia, empleabilidad, sostenibilidad y competencias digitales',
      ],
    },
    {
      mes: 'Después del viaje',
      titulo: 'Seguimiento y difusión',
      objetivo:
        'Convertir la experiencia del viaje en acción local y en resultados compartidos.',
      hitos: [
        'Sesiones de reflexión y reconocimiento de competencias con Youthpass',
        'Tres sesiones de difusión conducidas por los participantes en centros educativos de Melilla, una por grupo',
        'Portfolio digital «Melilla is Europe»',
        'Evento público final «DiscoverEU Youth Day»',
      ],
    },
  ],
  socios: [
    {
      nombre: 'Estrella del Rif',
      tipo: 'Organización solicitante · organización juvenil',
      pais: 'España (Melilla)',
    },
  ],
  resultados: [
    'Portfolio digital «Melilla is Europe»: un libro electrónico con el itinerario, los resultados de aprendizaje, las visitas de estudio, el conocimiento recogido en las entidades visitadas y los testimonios de los participantes. Alcance previsto: 50 organizaciones y 200 personas.',
    'Evento público final «DiscoverEU Youth Day», que reúne a los tres grupos de viaje con la comunidad local, entidades y responsables públicos.',
    'Tres sesiones de difusión conducidas por los participantes en centros educativos de Melilla, con 20 jóvenes en cada una, 60 en total.',
    'Difusión digital de los propios participantes (publicaciones, vídeos, testimonios), con una huella prevista de 15.000 visualizaciones.',
  ],
  impacto: [
    {
      ambito: 'Jóvenes',
      texto:
        'Más confianza, autoestima, responsabilidad y autonomía; más conocimiento sobre los procesos e instituciones democráticas y el patrimonio cultural europeo; conciencia de su papel como ciudadanía española y europea; competencias laborales y nociones de emprendimiento; y mejor capacidad de decisión, análisis y pensamiento crítico.',
    },
    {
      ambito: 'Asociación',
      texto:
        'Mejores prácticas organizativas en captación, metodologías de educación no formal y creación y prueba de herramientas de inclusión; refuerzo de la capacidad del equipo para trabajar con jóvenes con menos oportunidades; y más visibilidad y credibilidad a nivel local y europeo.',
    },
    {
      ambito: 'Melilla',
      texto:
        'Atraer a la juventud al asociacionismo y al desarrollo de una comunidad juvenil estructurada en la ciudad, en línea con el proyecto de crear un Foro de la Juventud de Melilla que dé voz y participación real a los jóvenes en la vida democrática de la región.',
    },
    {
      ambito: 'España y Europa',
      texto:
        'Desarrollo e inclusión de una región periférica, con más cohesión social y más conexión entre la ciudadanía; y jóvenes europeos con mejor comprensión de los valores de la UE, acercando Melilla a los procesos europeos de toma de decisiones.',
    },
  ],
  orden: 2,
};

// ─────────────────────────────────────────────────────────────────────────────
// KA154-YOU · EU Voices (convocatoria 2026, ronda 2)
//
// Sale de la solicitud enviada y del Anexo 1 del convenio. La Agencia Nacional no
// financia el apoyo a eventos de la academia de debate, que es en linea, pero no
// retira la actividad. No se dan dias exactos ni sedes: siguen siendo los
// previstos en la solicitud y estan por confirmar.
// ─────────────────────────────────────────────────────────────────────────────

export const euVoices: Proyecto = {
  slug: 'eu-voices',
  titulo: 'EU Voices',
  tituloCorto: 'EU Voices',
  acronimo: 'EU-V',
  programa: 'Erasmus+ Juventud',
  accion: 'KA154-YOU · Actividades de participación juvenil',
  convocatoria: 'Convocatoria 2026, ronda 2',
  agencia: 'INJUVE, Agencia Nacional Española de la Juventud (ES02)',
  inicio: '2027-02-01',
  fin: '2027-08-31',
  fechasLabel: 'Febrero a agosto de 2027',
  duracion: '7 meses',
  estado: 'aprobado',
  ambito: 'Nacional, con encuentros en Melilla y Madrid',
  badge: 'KA154 · Participación juvenil',
  badgeColor: 'terracota',
  resumen:
    'Jóvenes de 14 a 17 años de distintas comunidades autónomas aprenden cómo ' +
    'funciona la Unión Europea, entrenan el debate y participan en una simulación ' +
    'nacional del Parlamento Europeo, que termina con un foro de diálogo con ' +
    'responsables públicos.',
  problema: [
    'Muchos jóvenes tienen interés por participar, pero no conocen los mecanismos para hacerlo. Según el Eurobarómetro sobre juventud y democracia, el 64 % participa en organizaciones de la sociedad civil y solo el 46 % dice conocer las elecciones como vía de participación.',
    'El proyecto se dirige a adolescentes que todavía no tienen edad para votar y les da un espacio para expresar sus opiniones y llevar propuestas a responsables políticos.',
    'Las entidades juveniles y los centros educativos necesitan materiales abiertos para organizar por su cuenta una simulación del Parlamento Europeo.',
  ],
  objetivoGeneral:
    'Acercar la democracia europea a jóvenes de 14 a 17 años mediante el aprendizaje ' +
    'no formal, la cocreación y la participación experiencial.',
  objetivosEspecificos: [
    'Aumentar el conocimiento sobre la Unión Europea, sus instituciones y los mecanismos de participación democrática.',
    'Desarrollar competencias de comunicación, oratoria, argumentación, pensamiento crítico, negociación y trabajo en equipo.',
    'Capacitar a los jóvenes para identificar retos que les afectan y convertirlos en propuestas.',
    'Reforzar su confianza para participar y dialogar con las instituciones, con oportunidades reales para jóvenes con menos oportunidades.',
    'Dotar a las entidades socias de una metodología común y una guía abierta para organizar simulaciones del Parlamento Europeo.',
  ],
  destinatarios: [
    'Jóvenes de 14 a 17 años de distintas comunidades autónomas, seleccionados por convocatoria pública.',
    'Habrá plazas reservadas para alumnado de los centros educativos colaboradores y atención especial a jóvenes con menos oportunidades.',
    'Entre 10 y 15 jóvenes de las entidades asumen tareas de diseño, facilitación y evaluación.',
  ],
  temas: [
    'Participación democrática',
    'Ciudadanía y valores europeos',
    'Conocimiento de la Unión Europea',
  ],
  actividades: [
    {
      id: 'YPMOB01',
      tipo: 'Encuentro presencial con movilidad',
      titulo: 'Academia Europea',
      lugar: 'Melilla',
      fechas: 'Prevista para febrero de 2027',
      duracion: '3 días',
      participantes: '24 participantes, 10 de ellos con menos oportunidades',
      descripcion:
        'Tres módulos sobre Europa y ciudadanía, el funcionamiento de la Unión Europea ' +
        'y la participación democrática, con dinámicas, debates y ejercicios prácticos.',
    },
    {
      id: 'YPEVO02',
      tipo: 'Actividad en línea',
      titulo: 'Academia de debate y oratoria',
      lugar: 'En línea',
      duracion: '3 sesiones',
      participantes: '56 participantes, 20 de ellos con menos oportunidades',
      descripcion:
        'Preparación para la simulación. Se trabajan el debate y la oratoria, el ' +
        'funcionamiento de las comisiones, las enmiendas, los grupos políticos y la negociación.',
    },
    {
      id: 'YPMOB03',
      tipo: 'Encuentro presencial con movilidad',
      titulo: 'Simulación Nacional del Parlamento Europeo y Foro de Diálogo Europeo',
      lugar: 'Madrid',
      fechas: 'Prevista para finales de junio de 2027',
      duracion: '5 días',
      participantes: '40 participantes, 13 de ellos con menos oportunidades',
      descripcion:
        'Durante cuatro días los participantes hacen de eurodiputados, forman grupos ' +
        'políticos, debaten en comisión y votan sus resoluciones en pleno. El quinto ' +
        'día las presentan en un foro con responsables públicos.',
    },
  ],
  fases: [
    {
      mes: 'Mes 1',
      titulo: 'Lanzamiento y selección',
      objetivo: 'Abrir la convocatoria y formar el grupo.',
      hitos: [
        'Convocatoria pública con igualdad de oportunidades',
        'Sesión inaugural en línea y evaluación inicial',
        'Reunión de coordinación entre las entidades socias',
      ],
    },
    {
      mes: 'Primeros meses',
      titulo: 'Formación',
      objetivo: 'Conocer la Unión Europea y preparar la simulación.',
      hitos: ['Academia Europea en Melilla', 'Academia de debate y oratoria en línea'],
    },
    {
      mes: 'Mes 5',
      titulo: 'Simulación y foro',
      objetivo: 'Poner en práctica lo aprendido y dialogar con responsables públicos.',
      hitos: [
        'Simulación Nacional del Parlamento Europeo en Madrid',
        'Foro de Diálogo Europeo',
        'Lanzamiento de la Red de Jóvenes Embajadores',
      ],
    },
    {
      mes: 'Meses 6 y 7',
      titulo: 'Resultados y evaluación',
      objetivo: 'Publicar los resultados para que otras entidades los reutilicen.',
      hitos: [
        'Difusión de las resoluciones y las conclusiones del foro',
        'Guía abierta para organizar una simulación del Parlamento Europeo',
        'Evaluación final con jóvenes y entidades',
      ],
    },
  ],
  socios: [
    {
      nombre: 'Estrella del Rif',
      tipo: 'Organización solicitante y coordinadora · organización juvenil',
      pais: 'España (Melilla)',
    },
    { nombre: 'Equipo Europa', tipo: 'Organización socia · organización juvenil', pais: 'España (Madrid)' },
    { nombre: 'IES La Senda', tipo: 'Organización socia · centro de educación secundaria', pais: 'España (Getafe)' },
    { nombre: 'Asociación Cultural Estrellas del Sur', tipo: 'Organización socia · organización no gubernamental', pais: 'España (Córdoba)' },
    { nombre: 'Asociación Juvenil Horizonte Rioja', tipo: 'Organización socia · organización no gubernamental', pais: 'España (Logroño)' },
    { nombre: 'Club de Debate de la Universidad de Murcia', tipo: 'Organización socia · organización juvenil', pais: 'España (Murcia)' },
  ],
  resultados: [
    'Resoluciones elaboradas y votadas por los participantes durante la simulación.',
    'Guía abierta para que centros educativos y entidades organicen su propia simulación del Parlamento Europeo.',
    'Red de Jóvenes Embajadores, para seguir compartiendo oportunidades de participación.',
  ],
  impacto: [
    {
      ambito: 'Jóvenes',
      texto:
        'Más conocimiento de la Unión Europea, mejores competencias de debate y negociación y más confianza para expresar opiniones y tratar con instituciones.',
    },
    {
      ambito: 'Entidades',
      texto:
        'Una cooperación más estable entre entidades juveniles y centros educativos. Se espera que al menos el 80 % de las entidades quiera reutilizar la metodología.',
    },
  ],
  orden: 3,
};

// ─────────────────────────────────────────────────────────────────────────────
// KA155-YOU · Mirrors of Europe (convocatoria 2026, ronda 2)
//
// Aprobado sin recorte. El formulario dice 10 meses (marzo a diciembre de 2027) y
// es lo que se publica. Las colaboraciones locales no se nombran hasta que esten
// confirmadas por escrito.
// ─────────────────────────────────────────────────────────────────────────────

const viajeMirrors = {
  tipo: 'Viaje grupal DiscoverEU',
  lugar: 'Madrid, Barcelona, París y Estrasburgo',
  duracion: '12 días de viaje',
  participantes: '5 participantes y 1 persona acompañante',
};

export const mirrorsOfEurope: Proyecto = {
  slug: 'mirrors-of-europe',
  titulo: 'Mirrors of Europe',
  tituloCorto: 'Mirrors of Europe',
  acronimo: 'MoE',
  programa: 'Erasmus+ Juventud',
  accion: 'KA155-YOU · Acción de inclusión de DiscoverEU',
  convocatoria: 'Convocatoria 2026, ronda 2',
  agencia: 'INJUVE, Agencia Nacional Española de la Juventud (ES02)',
  inicio: '2027-03-01',
  fin: '2027-12-31',
  fechasLabel: 'Marzo a diciembre de 2027',
  duracion: '10 meses',
  estado: 'aprobado',
  ambito: 'Melilla y viajes por España y Francia',
  badge: 'KA155 · DiscoverEU',
  badgeColor: 'turquesa',
  resumen:
    'Diez jóvenes de Melilla de 18 a 21 años viajan en dos grupos por Madrid, ' +
    'Barcelona, París y Estrasburgo. Salen con preguntas nacidas en su ciudad, las ' +
    'comparan con otras realidades europeas y vuelven con una acción para Melilla.',
  problema: [
    'Desde Melilla hace falta una conexión adicional para llegar a la red de transporte del continente, lo que encarece y complica cualquier viaje por Europa.',
    'El 43,7 % de la población de Melilla estaba en riesgo de pobreza o exclusión social, frente al 25,7 % en el conjunto de España (INE, Encuesta de Condiciones de Vida 2025).',
    'Unos 30 jóvenes de la asociación participaron en la elección de la ruta y de los museos antes de presentar el proyecto.',
  ],
  objetivoGeneral:
    'Facilitar que 10 jóvenes de Melilla con menos oportunidades viajen con DiscoverEU ' +
    'con el apoyo que necesiten, desarrollen competencias prácticas e interculturales y ' +
    'apliquen lo aprendido en su vida y en su comunidad.',
  objetivosEspecificos: [
    'Que cada participante asuma al menos dos tareas del viaje adaptadas a sus necesidades, como orientarse, llevar el presupuesto o tomar decisiones.',
    'Que cada grupo complete al menos tres Misiones MIRROR, que parten de preguntas sobre Melilla y las contrastan con otras realidades europeas.',
    'Que lo aprendido se reconozca con Youthpass y se aplique en una acción local y en un próximo paso personal.',
    'Que la asociación pruebe sus métodos en el primer viaje e introduzca al menos tres mejoras en el segundo.',
  ],
  destinatarios: [
    '10 jóvenes de Melilla de entre 18 y 21 años con menos oportunidades, en dos grupos de 5.',
    'La selección será abierta y accesible, y valorará las barreras de cada persona.',
    'Cada grupo viaja con una persona de apoyo de la asociación.',
  ],
  temas: [
    'Inclusión de jóvenes con menos oportunidades',
    'Aprendizaje intercultural',
    'Autonomía y ciudadanía europea',
  ],
  actividades: [
    {
      ...viajeMirrors,
      id: 'DEUIN1',
      titulo: 'Mirrors of Europe I',
      descripcion:
        'Primer viaje. Incluye visitas al Museo Reina Sofía, al museo de historia de la ' +
        'inmigración de París y una actividad en torno al Parlamento Europeo en ' +
        'Estrasburgo. El grupo decide los horarios, el alojamiento y las tareas dentro de la ruta.',
    },
    {
      ...viajeMirrors,
      id: 'DEUIN2',
      titulo: 'Mirrors of Europe II',
      descripcion:
        'Segundo viaje, con la misma ruta y otro grupo. Aplica las mejoras que salgan ' +
        'de evaluar el primero.',
    },
  ],
  fases: [
    {
      mes: 'Antes del viaje',
      titulo: 'Preparación',
      objetivo: 'Llegar al viaje con un plan propio y los apoyos acordados.',
      hitos: [
        'Plan individual de apoyo y aprendizaje',
        'Seis bloques de preparación',
        'Ensayo de autonomía en Melilla',
      ],
    },
    {
      mes: 'Durante el viaje',
      titulo: 'Movilidad',
      objetivo: 'Aprender viajando, con responsabilidades que crecen poco a poco.',
      hitos: [
        'Al menos tres Misiones MIRROR por grupo',
        'Tareas de viaje repartidas entre los participantes',
        'Seguimiento diario del bienestar y reflexión en grupo',
      ],
    },
    {
      mes: 'Después del viaje',
      titulo: 'De vuelta en Melilla',
      objetivo: 'Aplicar y compartir lo aprendido.',
      hitos: [
        'Reconocimiento del aprendizaje con Youthpass',
        'Una acción local por grupo en los tres meses siguientes',
        'Un próximo paso personal en formación, voluntariado o movilidad',
      ],
    },
  ],
  socios: [
    {
      nombre: 'Estrella del Rif',
      tipo: 'Organización solicitante · organización juvenil',
      pais: 'España (Melilla)',
    },
  ],
  resultados: [
    'Dos acciones locales dirigidas por los participantes, con al menos 25 asistentes previstos en cada una.',
    'Un paquete de métodos MIRROR accesible, que se enviará a doce organizaciones.',
    'Catorce publicaciones sobre el proceso antes, durante y después de los viajes.',
  ],
  impacto: [
    {
      ambito: 'Jóvenes',
      texto:
        'Más autonomía para viajar y decidir, y una mirada más crítica sobre la identidad, la diversidad y la pertenencia. Se espera que al menos 8 de los 10 participantes muestren avances.',
    },
    {
      ambito: 'Asociación y Melilla',
      texto:
        'Un método probado para preparar movilidades inclusivas y oportunidades para que otros jóvenes de la ciudad conozcan DiscoverEU de primera mano.',
    },
  ],
  orden: 4,
};

export const proyectos: Proyecto[] = [
  democraciaSinBarreras,
  melillaIsEurope,
  euVoices,
  mirrorsOfEurope,
];

export const proyectosPorSlug = new Map(proyectos.map((p) => [p.slug, p]));

export default proyectos;
