/**
 * Central de contenidos institucionales — CBT Polotitlán
 */

export type NavSectionId = 'inicio' | 'nosotros' | 'avisos' | 'oferta' | 'contacto';

export interface NavItem {
  id: NavSectionId;
  label: string;
  href: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
}

export interface SiteConfig {
  shortName: string;
  fullName: string;
  cct: string;
  subsystemLabel: string;
  cycleLabel: string;
  copyright: string;
}

export interface HeroMetric {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface HeroContent {
  seasonalGreeting: string;
  titleStart: string;
  titleHighlight: string;
  titleEnd: string;
  subtitle: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  metrics: HeroMetric[];
}

export type AboutPillarId = 'mision' | 'vision' | 'valores';

export interface AboutSubItem {
  title: string;
  description: string;
}

export interface AboutPillar {
  id: AboutPillarId;
  title: string;
  badge: string;
  summary: string;
  extendedText: string;
  accentGradient: string;
  accentBadgeClass: string;
  items: AboutSubItem[];
}

export interface AboutSectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  identityCard: {
    title: string;
    description: string;
    mascot: MediaAsset & {
      title: string;
      subtitle: string;
    };
    galleryLink: {
      label: string;
      href: string;
    };
    facts: Array<{ label: string; value: string }>;
  };
  pillars: AboutPillar[];
}

export type NewsCategory =
  | 'Todas'
  | 'Convocatorias'
  | 'Académico'
  | 'Vinculación'
  | 'Comunidad';

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  highlights: string[];
  category: Exclude<NewsCategory, 'Todas'>;
  date: string;
  readTime: string;
  department: string;
  featured?: boolean;
}

export interface NewsSectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  categories: NewsCategory[];
}

export type OfferingGroup = 'Todas' | 'Especialidades' | 'Enfoque y Actividades';

export type OfferingIconKey =
  | 'cpu'
  | 'penTool'
  | 'graduation'
  | 'flask'
  | 'users';

export interface EducationalOffering {
  id: string;
  code: string;
  title: string;
  group: Exclude<OfferingGroup, 'Todas'>;
  icon: OfferingIconKey;
  summary: string;
  competencies: string[];
  durationOrMode: string;
  accentFrom: string;
  accentTo: string;
}

export interface OfferingsSectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  groups: OfferingGroup[];
}

export interface ContactDetail {
  id: string;
  label: string;
  value: string;
  sublabel: string;
  href?: string;
}

export interface SocialLink {
  id: 'facebook' | 'instagram' | 'youtube' | 'email';
  label: string;
  handle: string;
  href: string;
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  locationTitle: string;
  locationSublabel: string;
  mapsUrl: string;
  details: ContactDetail[];
  inquiryTopics: string[];
  socials: SocialLink[];
}

/* -------------------------------------------------------------------------- */
/* Datos institucionales generales                                            */
/* -------------------------------------------------------------------------- */

export const siteConfig: SiteConfig = {
  shortName: 'CBT Polotitlán',
  fullName: 'Centro de Bachillerato Tecnológico Polotitlán',
  cct: '15ECT0095M',
  subsystemLabel: 'Bachillerato Tecnológico',
  cycleLabel: 'Ciclo Escolar 2026 – 2027',
  copyright: '© 2026 CBT Polotitlán · C.C.T. 15ECT0095M. Todos los derechos reservados.',
};

export const navigationItems: NavItem[] = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'nosotros', label: 'Nosotros', href: '#nosotros' },
  { id: 'avisos', label: 'Avisos / Relevantes', href: '#avisos' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
];

export const heroContent: HeroContent = {
  seasonalGreeting: '¡Felices fiestas decembrinas, Lobos CBT!',
  titleStart: 'Educación tecnológica con ',
  titleHighlight: 'visión de futuro',
  titleEnd: ' y sentido humano',
  subtitle:
    'En el CBT Polotitlán preparamos a jóvenes con una formación integral que combina el bachillerato general con competencias técnicas prácticas, impulsando su ingreso a la educación superior y al entorno productivo.',
  primaryCta: {
    label: 'Explorar Oferta Educativa',
    href: '#oferta',
  },
  secondaryCta: {
    label: 'Avisos Relevantes',
    href: '#avisos',
  },
  metrics: [
    {
      id: 'modelo',
      label: 'Modelo Bivalente',
      value: 'Bachillerato + Técnico',
      detail: 'Certificado de estudios y formación tecnológica especializada',
    },
    {
      id: 'practica',
      label: 'Enfoque Práctico',
      value: 'Vinculación Activa',
      detail: 'Proyectos integradores, prácticas y estadías formativas',
    },
    {
      id: 'comunidad',
      label: 'Orgullo Lobos CBT',
      value: 'Desde 2001 · +350 Alumnos',
      detail: 'Comunidad escolar consolidada con acompañamiento docente cercano',
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Sección Nosotros: Identidad, Mascota, Misión, Visión y Valores             */
/* -------------------------------------------------------------------------- */

export const aboutContent: AboutSectionContent = {
  eyebrow: 'Nosotros · Identidad Institucional',
  title: 'Principios que impulsan nuestra comunidad escolar',
  subtitle:
    'Conoce nuestra trayectoria, nuestra mascota Lobos CBT y los pilares que guían la excelencia académica y humana del plantel.',
  identityCard: {
    title: 'Centro de Bachillerato Tecnológico Polotitlán',
    description:
      'Institución pública de bachillerato tecnológico fundada en 2001, con una comunidad superior a 350 estudiantes y cerca de 50 docentes comprometidos con el desarrollo académico y técnico.',
    mascot: {
      src: `${import.meta.env.BASE_URL}images/mascota-lobos-futbol.png`,
      alt: 'Mascota Lobos CBT con pans deportivo haciendo dominadas con balón de fútbol',
      title: 'Comunidad Lobos CBT',
      subtitle: 'Identidad, compañerismo y espíritu deportivo estudiantil',
    },
    galleryLink: {
      label: 'Ver galería oficial en Facebook',
      href: 'https://www.facebook.com/cbt.polotitlan/photos_albums',
    },
    facts: [
      { label: 'Trayectoria', value: 'Fundado en 2001' },
      { label: 'Estudiantado', value: '120  alumnos' },
      { label: 'Docentes', value: '30  profesores' },],
  },
  pillars: [
    {
      id: 'mision',
      title: 'Misión',
      badge: 'Propósito formativo',
      summary:
        'Formar bachilleres técnicos competentes, críticos y comprometidos con el bienestar de su entorno mediante una educación tecnológica pertinente e incluyente.',
      extendedText:
        'Nuestro compromiso cotidiano es ofrecer acompañamiento académico cercano, laboratorios y actividades prácticas que fortalezcan las habilidades científicas, digitales, comunicativas y socioemocionales de cada estudiante.',
      accentGradient: 'from-[#0F3D91] to-[#1D4ED8]',
      accentBadgeClass: 'bg-blue-700/10 text-blue-900 border-blue-200/80',
      items: [
        {
          title: 'Formación Bivalente Integral',
          description:
            'Equilibrio entre las asignaturas del marco curricular común y el componente profesional técnico.',
        },
        {
          title: 'Aprendizaje Basado en Proyectos',
          description:
            'Resolución de retos reales de la comunidad con pensamiento analítico y creatividad.',
        },
        {
          title: 'Acompañamiento Estudiantil',
          description:
            'Tutorías académicas y orientación vocacional continua a lo largo de la trayectoria escolar.',
        },
      ],
    },
    {
      id: 'vision',
      title: 'Visión',
      badge: 'Horizonte institucional',
      summary:
        'Consolidarnos como una institución referente de educación media superior tecnológica en la región norte del Estado de México por su calidad y vinculación.',
      extendedText:
        'Aspiramos a que nuestras egresadas y egresados destaquen por su ética profesional, dominio de herramientas tecnológicas actuales y capacidad de liderazgo para transformar positivamente su entorno.',
      accentGradient: 'from-[#047857] to-[#10B981]',
      accentBadgeClass: 'bg-emerald-700/10 text-emerald-900 border-emerald-200/80',
      items: [
        {
          title: 'Innovación Pedagógica',
          description:
            'Actualización continua de metodologías didácticas, entornos digitales y cultura científica.',
        },
        {
          title: 'Vinculación Estratégica',
          description:
            'Alianzas sólidas con instituciones de educación superior, empresas y organismos locales.',
        },
        {
          title: 'Egreso con Alta Proyección',
          description:
            'Jóvenes preparados para continuar estudios universitarios o integrarse al ámbito productivo.',
        },
      ],
    },
    {
      id: 'valores',
      title: 'Valores',
      badge: 'Cultura y convivencia',
      summary:
        'Promovemos una convivencia respetuosa, participativa y responsable donde cada integrante de la comunidad escolar crece con dignidad y propósito.',
      extendedText:
        'Nuestros valores orientan las decisiones en el aula, en las prácticas tecnológicas y en la relación cercana con madres, padres de familia y nuestra sociedad.',
      accentGradient: 'from-[#0F3D91] to-[#047857]',
      accentBadgeClass: 'bg-blue-700/10 text-blue-900 border-blue-200/80',
      items: [
        {
          title: 'Responsabilidad y Ética',
          description:
            'Cumplimiento consciente de metas académicas, cuidado de las instalaciones y honestidad.',
        },
        {
          title: 'Inclusión y Respeto',
          description:
            'Entorno escolar libre de discriminación que valora la diversidad y el diálogo constructivo.',
        },
        {
          title: 'Innovación y Curiosidad',
          description:
            'Disposición constante por investigar, experimentar y mejorar procesos con enfoque técnico.',
        },
        {
          title: 'Compromiso Comunitario',
          description:
            'Sentido de pertenencia e identidad Lobos CBT mediante proyectos con impacto social y ambiental.',
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Sección Temas Relevantes / Noticias                                        */
/* -------------------------------------------------------------------------- */

export const newsSectionContent: NewsSectionContent = {
  eyebrow: 'Avisos y Temas Relevantes',
  title: 'Actualidad y comunicados del plantel',
  subtitle:
    'Consulta convocatorias, actividades académicas, vinculación tecnológica y vida estudiantil. Haz clic en cualquier publicación para leer la nota completa.',
  categories: ['Todas', 'Convocatorias', 'Académico', 'Vinculación', 'Comunidad'],
};

export const newsPosts: NewsArticle[] = [
  {
    id: 'aviso-nuevo-ingreso',
    slug: 'orientacion-proceso-nuevo-ingreso',
    title: 'Orientación para Aspirantes y Proceso de Pre-registro',
    excerpt:
      'Información para egresados de secundaria sobre nuestro modelo bivalente, acompañamiento en pre-registro y atención directa en el plantel.',
    content: [
      'El Centro de Bachillerato Tecnológico Polotitlán da la bienvenida a las y los jóvenes próximos a egresar de secundaria interesados en cursar nuestras especialidades de Técnico en Informática y Técnico en Diseño Asistido por Computadora.',
      'Nuestro equipo de orientación educativa y servicios escolares acompaña a las familias durante el calendario de pre-registro por inicial de CURP y brinda asesoría presencial para resolver dudas sobre documentación y requisitos.',
      'Acércate al plantel para conocer nuestras instalaciones, talleres de cómputo, laboratorio de diseño y actividades de formación integral.',
    ],
    highlights: [
      'Acompañamiento institucional para completar el pre-registro en plataforma.',
      'Atención presencial para aspirantes, madres, padres de familia y tutores.',
      'Orientación vocacional sobre Informática y Diseño Asistido por Computadora.',
    ],
    category: 'Convocatorias',
    date: 'Ciclo Escolar 2026–2027',
    readTime: '3 min de lectura',
    department: 'Servicios Escolares y Orientación',
    featured: true,
  },
  {
    id: 'feria-proyectos-tecnologicos',
    slug: 'muestra-academica-proyectos-tecnologicos',
    title: 'Muestra Académica de Proyectos Tecnológicos y Prototipos',
    excerpt:
      'Estudiantes de distintos semestres presentan soluciones aplicadas integrando programación, bases de datos, diseño digital y metodología científica.',
    content: [
      'La comunidad estudiantil del CBT Polotitlán desarrolla cada semestre proyectos transversales en los que convergen asignaturas de ciencias exactas, comunicación y módulos tecnológicos.',
      'Estos encuentros fortalecen el trabajo colaborativo, la argumentación técnica y la vinculación con necesidades reales del entorno productivo y comunitario.',
      'Las mejores propuestas representan a nuestro plantel en encuentros académicos, olimpiadas de ciencia y ferias tecnológicas regionales.',
    ],
    highlights: [
      'Exposición abierta de prototipos digitales y proyectos integradores.',
      'Evaluación enfocada en viabilidad, impacto social y claridad técnica.',
      'Participación transversal de grupos de Informática y Diseño CAD.',
    ],
    category: 'Académico',
    date: 'Academia Tecnológica',
    readTime: '4 min de lectura',
    department: 'Subdirección Académica',
    featured: true,
  },
  {
    id: 'trayectoria-practicas-estadias',
    slug: 'vinculacion-practicas-y-estadias',
    title: 'Vinculación Productiva: Prácticas de Ejecución y Estadías',
    excerpt:
      'Convenios con empresas e instituciones de la región para que el alumnado consolide sus competencias profesionales en escenarios laborales reales.',
    content: [
      'Uno de los pilares del Bachillerato Tecnológico es la Trayectoria Académico Laboral, que acerca progresivamente a las y los jóvenes a entornos profesionales reales desde los semestres intermedios.',
      'A través de prácticas de observación, ejecución de competencias y estadías finales, el alumnado consolida hábitos de trabajo, comunicación organizacional y ética técnica bajo la supervisión de docentes asesores.',
      'Este proceso facilita la elaboración de la Memoria de Trabajo Profesional y fortalece las oportunidades de inserción laboral al egresar.',
    ],
    highlights: [
      'Seguimiento continuo por parte de docentes tutores y enlace de vinculación.',
      'Desarrollo de competencias profesionales verificables en campo.',
      'Vinculación con despachos de diseño, áreas de TI, comercios e instituciones.',
    ],
    category: 'Vinculación',
    date: 'Coordinación de Vinculación',
    readTime: '3 min de lectura',
    department: 'Vinculación y Estadías',
  },
  {
    id: 'comunidad-lobos-cbt',
    slug: 'identidad-lobos-cbt-deporte-y-cultura',
    title: 'Orgullo Lobos CBT: Deporte, Cultura y Vida Estudiantil',
    excerpt:
      'La comunidad Lobos CBT impulsa la activación física, el arte, el civismo y el trabajo en equipo dentro de un ambiente escolar sano y participativo.',
    content: [
      'Más allá de las aulas y los laboratorios, en el CBT Polotitlán fomentamos el espíritu Lobos CBT mediante encuentros deportivos, ceremonias cívicas, actividades culturales y clubes estudiantiles.',
      'La participación en estas dinámicas fortalece el sentido de pertenencia, el compañerismo entre semestres y el desarrollo integral de cada estudiante.',
      'Te invitamos a mantenerte atento a las convocatorias de clubes y selecciones representativas del plantel durante cada inicio de semestre.',
    ],
    highlights: [
      'Fomento a hábitos saludables, respeto y trabajo en equipo.',
      'Participación en encuentros deportivos y culturales interplanteles.',
      'Integración estudiantil acompañada por nuestra mascota Lobos CBT.',
    ],
    category: 'Comunidad',
    date: 'Vida Estudiantil',
    readTime: '2 min de lectura',
    department: 'Extensión y Cultura',
    featured: true,
  },
  {
    id: 'becas-apoyos-estudiantiles',
    slug: 'informacion-becas-y-apoyos',
    title: 'Seguimiento a Programas de Becas y Control Escolar',
    excerpt:
      'Orientación oportuna sobre validación de matrícula vigente, expedición de constancias escolares y avisos oficiales para trámites de apoyo.',
    content: [
      'El plantel acompaña a las y los estudiantes en la verificación oportuna de su matrícula y documentación escolar requerida para los programas de becas y permanencia vigentes.',
      'Se recomienda a toda la comunidad estudiantil revisar periódicamente los avisos publicados en el plantel y verificar que su CURP y datos de contacto se encuentren actualizados.',
      'Para dudas sobre constancias de estudios o validación de expediente, acude directamente a la ventanilla de Servicios Escolares.',
    ],
    highlights: [
      'Verificación de matrícula vigente en Control Escolar.',
      'Atención directa para emisión de constancias de estudios.',
      'Difusión oportuna a través de los canales oficiales del plantel.',
    ],
    category: 'Convocatorias',
    date: 'Control Escolar',
    readTime: '3 min de lectura',
    department: 'Servicios Escolares',
  },
  {
    id: 'jornada-comunidad-tutorias',
    slug: 'acompanamiento-socioemocional-y-tutorias',
    title: 'Jornada de Tutorías, Bienestar Escolar y Reunión con Familias',
    excerpt:
      'Espacios de diálogo con madres, padres y tutores para dar seguimiento cercano al aprovechamiento académico y bienestar integral del estudiantado.',
    content: [
      'En el CBT Polotitlán entendemos la educación como un esfuerzo compartido entre escuela y familia. Por ello, realizamos jornadas periódicas de seguimiento académico y orientación socioemocional.',
      'Durante estas sesiones se comparten estrategias de estudio, seguimiento por parcial y canales directos de comunicación con los tutores de cada grupo.',
      'La participación constante de las familias es clave para que cada estudiante culmine con éxito su bachillerato tecnológico.',
    ],
    highlights: [
      'Atención personalizada por grupo y acompañamiento tutorial.',
      'Talleres de hábitos de estudio y convivencia escolar armónica.',
      'Canal abierto de comunicación con Orientación Educativa.',
    ],
    category: 'Comunidad',
    date: 'Bienestar Estudiantil',
    readTime: '2 min de lectura',
    department: 'Orientación Educativa',
  },
];

/* -------------------------------------------------------------------------- */
/* Sección Oferta Educativa (2 carreras oficiales) y Enfoque Formativo        */
/* -------------------------------------------------------------------------- */

export const offeringsSectionContent: OfferingsSectionContent = {
  eyebrow: 'Oferta Educativa y Enfoque Formativo',
  title: 'Carreras técnicas y formación integral',
  subtitle:
    'Cursando cualquiera de nuestras dos especialidades obtienes certificado de bachillerato y formación tecnológica profesional para continuar en la universidad o integrarte al ámbito laboral.',
  groups: ['Todas', 'Especialidades', 'Enfoque y Actividades'],
};

export const educationalOfferings: EducationalOffering[] = [
  {
    id: 'esp-informatica',
    code: 'CARRERA · 01',
    title: 'Técnico en Informática',
    group: 'Especialidades',
    icon: 'cpu',
    summary:
      'Formación especializada en desarrollo de software, diseño web, administración de bases de datos, redes de cómputo y mantenimiento de equipos.',
    competencies: [
      'Desarrollo de software',
      'Diseño web y bases de datos',
      'Redes y mantenimiento',
    ],
    durationOrMode: '6 semestres · Bachillerato Tecnológico',
    accentFrom: '#0F3D91',
    accentTo: '#1D4ED8',
  },
  {
    id: 'esp-diseno-cad',
    code: 'CARRERA · 02',
    title: 'Técnico en Diseño Asistido por Computadora',
    group: 'Especialidades',
    icon: 'penTool',
    summary:
      'Especialidad orientada a la representación gráfica digital, modelado geométrico 2D y 3D, interpretación de planos técnicos y prototipado mediante software CAD.',
    competencies: [
      'Modelado CAD 2D y 3D',
      'Dibujo e interpretación técnica',
      'Prototipado digital',
    ],
    durationOrMode: '6 semestres · Bachillerato Tecnológico',
    accentFrom: '#047857',
    accentTo: '#10B981',
  },
  {
    id: 'enfoque-practicas',
    code: 'ENF · 01',
    title: 'Estadías y Trayectoria Dual',
    group: 'Enfoque y Actividades',
    icon: 'graduation',
    summary:
      'Vinculación progresiva mediante prácticas de observación, ejecución y estadías finales que conectan el aula con la realidad profesional.',
    competencies: [
      'Asesoría docente',
      'Experiencia en campo',
      'Titulación técnica',
    ],
    durationOrMode: 'Componente Profesional',
    accentFrom: '#0F3D91',
    accentTo: '#2563EB',
  },
  {
    id: 'enfoque-ciencia',
    code: 'ENF · 02',
    title: 'Ciencia, Prototipos e Innovación',
    group: 'Enfoque y Actividades',
    icon: 'flask',
    summary:
      'Impulso a ferias científicas, metodologías STEAM y desarrollo de proyectos tecnológicos con impacto positivo en nuestra comunidad.',
    competencies: [
      'Investigación aplicada',
      'Trabajo colaborativo',
      'Pensamiento crítico',
    ],
    durationOrMode: 'Actividades Académicas',
    accentFrom: '#047857',
    accentTo: '#059669',
  },
  {
    id: 'enfoque-comunidad',
    code: 'ENF · 03',
    title: 'Tutorías, Deporte y Cultura',
    group: 'Enfoque y Actividades',
    icon: 'users',
    summary:
      'Acompañamiento cercano para el bienestar socioemocional, activación física, expresión artística y participación cívica estudiantil.',
    competencies: [
      'Orientación educativa',
      'Clubes Lobos CBT',
      'Convivencia escolar',
    ],
    durationOrMode: 'Formación Integral',
    accentFrom: '#1D4ED8',
    accentTo: '#047857',
  },
];

/* -------------------------------------------------------------------------- */
/* Contacto y Footer                                                          */
/* -------------------------------------------------------------------------- */

export const contactContent: ContactContent = {
  eyebrow: 'Contacto y Ubicación',
  title: 'Acércate al CBT Polotitlán',
  subtitle:
    '¿Tienes dudas sobre inscripciones, oferta educativa o vinculación institucional? Contáctanos o visítanos en nuestras instalaciones.',
  locationTitle: 'CBT Polotitlán',
  locationSublabel: 'Camino a Lindavista · C.P. 54237, Polotitlán de la Ilustración',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=CBT+Polotitl%C3%A1n',
  details: [
    {
      id: 'horario',
      label: 'Horario de Atención',
      value: 'Lunes a Viernes',
      sublabel: 'Atención presencial en Servicios Escolares y Dirección',
    },
    {
      id: 'correo',
      label: 'Correo Electrónico',
      value: '15ECT0095M.CBT@edugem.gob.mx',
      sublabel: 'Atención e información institucional',
      href: 'mailto:15ECT0095M.CBT@edugem.gob.mx',
    },
    {
      id: 'telefono',
      label: 'Teléfono del Plantel',
      value: '(427) 266 0666',
      sublabel: 'Línea telefónica directa de atención escolar',
      href: 'tel:+524272660666',
    },
  ],
  inquiryTopics: [
    'Nuevo Ingreso / Aspirantes',
    'Técnico en Informática',
    'Técnico en Diseño Asistido por Computadora',
    'Vinculación y Prácticas Profesionales',
    'Atención a Madres, Padres o Tutores',
  ],
  socials: [
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Álbumes y avisos oficiales de CBT Polotitlán',
      href: 'https://www.facebook.com/cbt.polotitlan/photos_albums',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@cbt.polotitlan',
      href: '#contacto',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: 'Canal CBT Polotitlán',
      href: 'https://www.youtube.com/results?search_query=CBT+Polotitlan',
    },
    {
      id: 'email',
      label: 'Correo',
      handle: '15ECT0095M.CBT@edugem.gob.mx',
      href: 'mailto:15ECT0095M.CBT@edugem.gob.mx',
    },
  ],
};
