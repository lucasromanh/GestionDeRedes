
import { ContentFormat, ContentStatus, ContentPiece, BrandSettings } from './types';

export const BRANDS: BrandSettings[] = [
  {
    id: 'b1',
    name: 'Farmacia Pastor',
    businessCategory: 'Farmacia y Salud',
    city: 'Cafayate, Salta',
    tone: 'Cercano, confiable, profesional',
    address: 'Calle Principal 123, Cafayate',
    phone: '+54 3868 421234',
    whatsapp: '+54 9 3868 123456',
    prohibitedWords: ['cura', 'curar', 'garantizado'],
    pillars: ['Salud y Prevención', 'Dermocosmética', 'Bebé y Familia', 'Temporadas', 'Promociones', 'Comunidad Local'],
    defaultDisclaimers: {
      health: 'Consultá a tu médico o farmacéutico.',
      promo: 'Promoción válida hasta agotar stock.',
      meds: 'Leé el prospecto antes de consumir.'
    }
  },
  {
    id: 'b2',
    name: 'Lucas Román',
    businessCategory: 'Desarrollo de Software & Arquitectura',
    city: 'Salta Capital',
    tone: 'Técnico, innovador, educativo, directo',
    address: 'Coworking Salta, Centro',
    phone: '+54 387 421234',
    whatsapp: '+54 9 387 654321',
    prohibitedWords: ['milagro', 'fácil', 'sin esfuerzo'],
    pillars: ['Código & Tips', 'Arquitectura', 'Productividad', 'Carrera IT', 'Showcase Proyectos', 'Tech News'],
    defaultDisclaimers: {
      health: 'Contenido educativo sobre tecnología.',
      promo: 'Sujeto a disponibilidad de consultoría.',
      meds: 'Revisar documentación oficial.'
    }
  },
  {
    id: 'b3',
    name: 'Hotel Asturias',
    businessCategory: 'Hotelería y Turismo',
    city: 'Cafayate, Salta',
    tone: 'Elegante, hospitalario, relajado, descriptivo',
    address: 'Güemes s/n, Cafayate',
    phone: '+54 3868 421000',
    whatsapp: '+54 9 3868 000111',
    prohibitedWords: ['barato', 'económico', 'disponibilidad total'],
    pillars: ['Hospedaje Colonial', 'Bodegas & Vinos', 'Relax en el Valle', 'Gastronomía Regional', 'Eventos & Salones', 'Tips Cafayate'],
    defaultDisclaimers: {
      health: 'Se recomienda reserva previa.',
      promo: 'Tarifas sujetas a cambios sin previo aviso.',
      meds: 'Consultar políticas de cancelación.'
    }
  },
  {
    id: 'b4',
    name: 'Vectra Group',
    businessCategory: 'Consultoría Ambiental e Industrial',
    city: 'Salta Capital',
    tone: 'Corporativo, serio, experto, comprometido',
    address: 'Parque Industrial, Salta',
    phone: '+54 387 4300000',
    whatsapp: '+54 9 387 000222',
    prohibitedWords: ['quizás', 'podría', 'posiblemente'],
    pillars: ['ISO 14001/SGA', 'ISO 14020 Etiquetas', 'ISO 14063 Com.', 'ISO 26000 RSE', 'Auditoría Ambiental', 'Normativas'],
    defaultDisclaimers: {
      health: 'Especialistas certificados en normas internacionales.',
      promo: 'Válido para auditorías presenciales y remotas.',
      meds: 'Cumplimiento legal ambiental vigente.'
    }
  },
  {
    id: 'b5',
    name: 'Saltacoders',
    businessCategory: 'Desarrollo Web y Sistemas',
    city: 'Salta Capital',
    tone: 'Moderno, ágil, disruptivo, profesional',
    address: 'Belgrano 1200, Salta',
    phone: '+54 387 4555555',
    whatsapp: '+54 9 387 555666',
    prohibitedWords: ['lento', 'bug', 'error'],
    pillars: ['Desarrollo Web/PWA', 'Sistemas de Gestión', 'Apps Móviles', 'EdTech & Gamificación', 'E-commerce & Pagos', 'Consultoría Tech'],
    defaultDisclaimers: {
      health: 'Soluciones escalables y seguras.',
      promo: 'Presupuestos personalizados sin cargo.',
      meds: 'Garantía de mantenimiento incluida.'
    }
  },
  {
    id: 'b6',
    name: 'Catalina Román',
    businessCategory: 'Marca Personal / Lifestyle',
    city: 'Salta Capital',
    tone: 'Espontáneo, fresco, estético, amigable',
    address: 'Salta, Argentina',
    phone: '',
    whatsapp: '+54 9 387 999888',
    prohibitedWords: ['publicidad', 'venta', 'compre'],
    pillars: ['Bitácora de Viaje', 'Lifestyle', 'Review de Spots', 'Personal / Vlogs', 'Tips de Estilo'],
    defaultDisclaimers: {
      health: 'Opiniones basadas en experiencia personal.',
      promo: 'No es contenido patrocinado a menos que se indique.',
      meds: 'Seguime para más tips.'
    }
  }
];

export const INITIAL_BRAND_SETTINGS = BRANDS[0];

export const SEED_PIECES: ContentPiece[] = [
  // FARMACIA PASTOR (4 piezas en revisión)
  { id: 'f1', brandId: 'b1', title: 'LANZAMIENTO DERMOCOSMÉTICA', format: ContentFormat.POST, pillar: 'Dermocosmética', status: ContentStatus.REVIEW, copy: 'Nueva línea para pieles sensibles...', hashtags: ['#Skincare'], cta: 'Ver más', assets: [], complianceFlags: [], scheduledDate: '2026-01-10' },
  { id: 'f2', brandId: 'b1', title: 'PREVENCIÓN GRIPE INVIERNO', format: ContentFormat.STORY, pillar: 'Salud y Prevención', status: ContentStatus.REVIEW, copy: 'Tips para reforzar defensas...', hashtags: ['#Salud'], cta: 'Consultar', assets: [], complianceFlags: [], scheduledDate: '2026-01-11' },
  { id: 'f3', brandId: 'b1', title: 'CUIDADO BUCAL INFANTIL', format: ContentFormat.REEL, pillar: 'Bebé y Familia', status: ContentStatus.REVIEW, copy: 'Hábitos desde pequeños...', hashtags: ['#Odontología'], cta: 'Ver guía', assets: [], complianceFlags: [], scheduledDate: '2026-01-12' },
  { id: 'f4', brandId: 'b1', title: 'PROMO SUPLEMENTOS VITAMINAS', format: ContentFormat.POST, pillar: 'Promociones', status: ContentStatus.REVIEW, copy: '2x1 en complejos multivitamínicos...', hashtags: ['#Promo'], cta: 'Comprar', assets: [], complianceFlags: [], scheduledDate: '2026-01-13' },

  // LUCAS ROMÁN (3 piezas en revisión)
  { id: 'l1', brandId: 'b2', title: 'MICROSERVICIOS VS MONOLITOS', format: ContentFormat.POST, pillar: 'Arquitectura', status: ContentStatus.REVIEW, copy: 'Cuándo elegir cada uno...', hashtags: ['#Arch'], cta: 'Leé más', assets: [], complianceFlags: [], scheduledDate: '2026-01-12' },
  { id: 'l2', brandId: 'b2', title: 'OPTIMIZACIÓN SQL QUERIES', format: ContentFormat.CAROUSEL, pillar: 'Código & Tips', status: ContentStatus.REVIEW, copy: 'Indexación y planes de ejecución...', hashtags: ['#SQL'], cta: 'Tutorial', assets: [], complianceFlags: [], scheduledDate: '2026-01-13' },
  { id: 'l3', brandId: 'b2', title: 'REVIEW TECLADOS MECÁNICOS', format: ContentFormat.REEL, pillar: 'Productividad', status: ContentStatus.REVIEW, copy: 'Switch Brown vs Blue...', hashtags: ['#Setup'], cta: 'Ver video', assets: [], complianceFlags: [], scheduledDate: '2026-01-14' },

  // HOTEL ASTURIAS (2 piezas en revisión)
  { id: 'h1', brandId: 'b3', title: 'DEGUSTACIÓN VALLES CALCHAQUÍES', format: ContentFormat.STORY, pillar: 'Bodegas & Vinos', status: ContentStatus.REVIEW, copy: 'Cata guiada en nuestro salón...', hashtags: ['#Wine'], cta: 'Reservar', assets: [], complianceFlags: [], scheduledDate: '2026-01-05' },
  { id: 'h2', brandId: 'b3', title: 'PAQUETE NOCHE ROMÁNTICA', format: ContentFormat.POST, pillar: 'Hospedaje Colonial', status: ContentStatus.REVIEW, copy: 'Escapada perfecta a Cafayate...', hashtags: ['#Relax'], cta: 'Ver precios', assets: [], complianceFlags: [], scheduledDate: '2026-01-06' },

  // VECTRA GROUP (5 piezas en revisión)
  { id: 'v1', brandId: 'b4', title: 'ISO 14001 EN MINERÍA', format: ContentFormat.POST, pillar: 'ISO 14001/SGA', status: ContentStatus.REVIEW, copy: 'Implementación estratégica...', hashtags: ['#Mining'], cta: 'Auditoría', assets: [], complianceFlags: [], scheduledDate: '2026-01-14' },
  { id: 'v2', brandId: 'b4', title: 'GESTIÓN RESIDUOS PELIGROSOS', format: ContentFormat.POST, pillar: 'Auditoría Ambiental', status: ContentStatus.REVIEW, copy: 'Protocolos de transporte y disposición...', hashtags: ['#Vectra'], cta: 'Contacto', assets: [], complianceFlags: [], scheduledDate: '2026-01-15' },
  { id: 'v3', brandId: 'b4', title: 'IMPACTO COMUNICACIÓN AMBIENTAL', format: ContentFormat.STORY, pillar: 'ISO 14063 Com.', status: ContentStatus.REVIEW, copy: 'Transparencia corporativa...', hashtags: ['#SGA'], cta: 'Ver reporte', assets: [], complianceFlags: [], scheduledDate: '2026-01-16' },
  { id: 'v4', brandId: 'b4', title: 'CERTIFICACIÓN RSE 2026', format: ContentFormat.POST, pillar: 'ISO 26000 RSE', status: ContentStatus.REVIEW, copy: 'Nuevos estándares globales...', hashtags: ['#RSE'], cta: 'Saber más', assets: [], complianceFlags: [], scheduledDate: '2026-01-17' },
  { id: 'v5', brandId: 'b4', title: 'ACTUALIZACIÓN LEY AMBIENTAL', format: ContentFormat.STORY, pillar: 'Normativas', status: ContentStatus.REVIEW, copy: 'Lo que tenés que saber para tu planta...', hashtags: ['#Ley'], cta: 'Consultar', assets: [], complianceFlags: [], scheduledDate: '2026-01-18' },

  // SALTACODERS (1 pieza en revisión)
  { id: 'sc1', brandId: 'b5', title: 'LEGACY A PWA', format: ContentFormat.POST, pillar: 'Desarrollo Web/PWA', status: ContentStatus.REVIEW, copy: 'Modernización de sistemas antiguos...', hashtags: ['#PWA'], cta: 'Demo', assets: [], complianceFlags: [], scheduledDate: '2026-01-08' },

  // CATALINA ROMÁN (7 piezas en revisión)
  { id: 'c1', brandId: 'b6', title: 'OOTD INVIERNO SALTA', format: ContentFormat.POST, pillar: 'Tips de Estilo', status: ContentStatus.REVIEW, copy: 'Capas y colores tierra...', hashtags: ['#Fashion'], cta: 'Ver outfit', assets: [], complianceFlags: [], scheduledDate: '2026-01-02' },
  { id: 'c2', brandId: 'b6', title: 'CAFÉ FAVORITO EN EL CENTRO', format: ContentFormat.STORY, pillar: 'Review de Spots', status: ContentStatus.REVIEW, copy: 'El mejor latte de la ciudad...', hashtags: ['#Coffee'], cta: 'Ver spot', assets: [], complianceFlags: [], scheduledDate: '2026-01-03' },
  { id: 'c3', brandId: 'b6', title: 'MI RUTINA DE MAÑANA', format: ContentFormat.REEL, pillar: 'Lifestyle', status: ContentStatus.REVIEW, copy: '5 AM club en Salta...', hashtags: ['#Vlog'], cta: 'Ver mas', assets: [], complianceFlags: [], scheduledDate: '2026-01-04' },
  { id: 'c4', brandId: 'b6', title: 'VLOG QUEBRADA', format: ContentFormat.REEL, pillar: 'Bitácora de Viaje', status: ContentStatus.REVIEW, copy: 'Un día entre cerros...', hashtags: ['#Salta'], cta: 'Ver vlog', assets: [], complianceFlags: [], scheduledDate: '2026-01-05' },
  { id: 'c5', brandId: 'b6', title: 'REVIEW SKINCARE', format: ContentFormat.STORY, pillar: 'Tips de Estilo', status: ContentStatus.REVIEW, copy: 'Mis básicos de este mes...', hashtags: ['#Skin'], cta: 'Link en bio', assets: [], complianceFlags: [], scheduledDate: '2026-01-06' },
  { id: 'c6', brandId: 'b6', title: 'PLAYLIST VIAJES', format: ContentFormat.POST, pillar: 'Personal / Vlogs', status: ContentStatus.REVIEW, copy: 'Lo que suena en mis rutas...', hashtags: ['#Music'], cta: 'Escuchar', assets: [], complianceFlags: [], scheduledDate: '2026-01-07' },
  { id: 'c7', brandId: 'b6', title: 'STORYTIME MI PRIMERA APP', format: ContentFormat.REEL, pillar: 'Personal / Vlogs', status: ContentStatus.REVIEW, copy: 'Cómo empecé en tech...', hashtags: ['#Story'], cta: 'Continuará', assets: [], complianceFlags: [], scheduledDate: '2026-01-08' }
];
