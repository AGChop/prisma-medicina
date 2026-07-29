import type { CategoriaConfig, Herramienta } from '../types';

export const CATEGORIES_CONFIG: CategoriaConfig[] = [
  {
    id: 'cat-clinica',
    slug: 'clinica',
    nombre: 'Herramientas Clínicas',
    descripcion: 'Protocolos de apoyo al diagnóstico y tratamiento en punto de atención.'
  },
  {
    id: 'cat-academia',
    slug: 'academia',
    nombre: 'PRISMA Academia',
    descripcion: 'Recursos educativos y autoevaluaciones formativas.'
  },
  {
    id: 'cat-servicio',
    slug: 'servicio',
    nombre: 'Información del Servicio',
    descripcion: 'Comunicados oficiales, roles de guardia y directorio.'
  },
  {
    id: 'cat-gestion',
    slug: 'gestion',
    nombre: 'Gestión Administrativa',
    descripcion: 'Organización diaria del servicio y distribución de camas.'
  },
  
  // Categorías Clínicas Específicas
  {
    id: 'cat-diagnostico',
    slug: 'clinica',
    nombre: 'Diagnóstico y exploración',
    descripcion: 'Herramientas de apoyo al diagnóstico por imagen y exploración física.',
    path: 'diagnostico-exploracion'
  },
  {
    id: 'cat-farmacologia',
    slug: 'clinica',
    nombre: 'Farmacología y terapéutica',
    descripcion: 'Guías de dosificación, seguridad y administración de medicamentos.',
    path: 'farmacologia-terapeutica'
  },
  {
    id: 'cat-calculadoras',
    slug: 'clinica',
    nombre: 'Calculadoras clínicas',
    descripcion: 'Calculadoras de gravedad, riesgo y scores fisiológicos.',
    path: 'calculadoras-clinicas'
  },
  {
    id: 'cat-monitorizacion',
    slug: 'clinica',
    nombre: 'Monitorización y soporte',
    descripcion: 'Asistentes para el monitoreo de pacientes y soporte vital.',
    path: 'monitorizacion-soporte'
  },
  {
    id: 'cat-protocolos',
    slug: 'clinica',
    nombre: 'Protocolos y algoritmos',
    descripcion: 'Guías algorítmicas de actuación clínica.',
    path: 'protocolos-algoritmos'
  }
];

export const TOOLS_CONFIG: Herramienta[] = [
  {
    id: 'tool-locus-pocus',
    slug: 'locus-pocus',
    nombre: 'LOCUS POCUS',
    descripcion: 'Guía interactiva de ecografía clínica a pie de cama (POCUS). Ventanas, mediciones y protocolos guiados.',
    ruta: '/app/herramientas/locus-pocus',
    categoria: 'clinica',
    categoryId: 'cat-diagnostico',
    modalidad: 'internal',
    esFavorito: true,
    esReciente: true,
    icono: 'Activity',
    estado: 'provisional',
    status: 'demo',
    allowedRoles: ['Residente', 'Administrador', 'Docente', 'Médico del Servicio', 'Coordinador Académico'],
    keywords: ['ultrasonido', 'ecografia', 'pocus', 'locus', 'corazon', 'pulmon', 'cardiologia', 'pulmonar', 'vexus', 'congestion', 'venosa', 'doppler', 'renal', 'suprahepatica'],
    gobernanza: {
      estadoEditorial: 'Publicado',
      version: '1.2.0',
      fechaCreacion: '2026-03-10',
      fechaActualizacion: '2026-07-15',
      fechaRevisionClinica: '2026-07-10',
      proximaFechaRevision: '2027-01-10',
      fuenteBibliografica: 'Protocolo del Servicio de Medicina Interna, Hospital San Rafael.',
      responsableRevision: 'Comité de Ecografía Clínica',
      historialCambios: [
        { fecha: '2026-03-10', autor: 'Docente Posgrado', descripcion: 'Lanzamiento inicial del prototipo.' },
        { fecha: '2026-07-15', autor: 'Coordinador de Ecografía', descripcion: 'Actualización de ventanas apicales.' }
      ],
      esDesactualizado: false
    }
  },
  {
    id: 'tool-farmaguide',
    slug: 'farmaguide',
    nombre: 'FarmaGuide',
    descripcion: 'Dosis habituales, ajustes por función renal/hepática, diluciones y alertas de seguridad de medicamentos comunes.',
    ruta: '/app/herramientas/farmaguide',
    categoria: 'clinica',
    categoryId: 'cat-farmacologia',
    modalidad: 'internal',
    esFavorito: true,
    esReciente: true,
    icono: 'Pills',
    estado: 'provisional',
    status: 'demo',
    allowedRoles: ['Residente', 'Administrador', 'Docente', 'Médico del Servicio', 'Coordinador Académico'],
    keywords: ['farmacos', 'medicamentos', 'dosis', 'dilucion', 'renal', 'seguridad', 'farmacologia'],
    gobernanza: {
      estadoEditorial: 'Publicado',
      version: '1.0.0',
      fechaCreacion: '2026-04-01',
      fechaActualizacion: '2026-04-01',
      fechaRevisionClinica: '2026-04-01',
      proximaFechaRevision: '2026-10-01',
      fuenteBibliografica: 'Manual de Farmacoterapia Institucional CCSS.',
      responsableRevision: 'Comité de Farmacoterapia',
      historialCambios: [
        { fecha: '2026-04-01', autor: 'Farmacia Clínica', descripcion: 'Lanzamiento inicial de tablas rápidas.' }
      ],
      esDesactualizado: false
    }
  },
  {
    id: 'tool-antibioticos',
    slug: 'antibioticos',
    nombre: 'Antibioticoterapia 2026',
    descripcion: 'Guía de dosificación empírica adaptada al perfil de resistencia local del Hospital San Rafael de Alajuela.',
    ruta: '',
    categoria: 'clinica',
    categoryId: 'cat-farmacologia',
    modalidad: 'placeholder',
    esFavorito: false,
    esReciente: false,
    icono: 'ShieldCheck',
    estado: 'desarrollo',
    status: 'soon',
    allowedRoles: ['Residente', 'Administrador', 'Docente', 'Médico del Servicio'],
    keywords: ['antibioticos', 'infeccion', 'resistencia', 'empirica', 'dosis', 'bacterias'],
    gobernanza: {
      estadoEditorial: 'Borrador',
      version: '0.9.0',
      fechaCreacion: '2026-07-10',
      fechaActualizacion: '2026-07-28',
      fechaRevisionClinica: '2026-07-28',
      proximaFechaRevision: '2026-10-28',
      fuenteBibliografica: 'Boletín de Microbiología del Hospital San Rafael.',
      responsableRevision: 'Comité de Farmacovigilancia',
      historialCambios: [],
      esDesactualizado: false
    }
  },
  {
    id: 'tool-tep',
    slug: 'tep',
    nombre: 'Calculadora de gravedad del TEP',
    descripcion: 'Estratificación del riesgo en tromboembolismo pulmonar agudo mediante scores PESI y Wells simplificado.',
    ruta: '',
    categoria: 'clinica',
    categoryId: 'cat-calculadoras',
    modalidad: 'placeholder',
    esFavorito: false,
    esReciente: false,
    icono: 'Calculator',
    estado: 'desarrollo',
    status: 'soon',
    allowedRoles: ['Residente', 'Administrador', 'Docente', 'Médico del Servicio'],
    keywords: ['tep', 'tromboembolismo', 'pulmonar', 'gravedad', 'wells', 'pesi', 'calculadora'],
    gobernanza: {
      estadoEditorial: 'Borrador',
      version: '0.1.0',
      fechaCreacion: '2026-07-01',
      fechaActualizacion: '2026-07-28',
      fechaRevisionClinica: '2026-07-28',
      proximaFechaRevision: '2026-08-28',
      fuenteBibliografica: 'Consenso internacional de TEP.',
      responsableRevision: 'Jefatura de Docencia',
      historialCambios: [],
      esDesactualizado: false
    }
  },
  {
    id: 'tool-ventilacion',
    slug: 'ventilacion',
    nombre: 'Ventilación Mecánica',
    descripcion: 'Asistente de configuración inicial, monitoreo y algoritmos para el destete ventilatorio.',
    ruta: '',
    categoria: 'clinica',
    categoryId: 'cat-monitorizacion',
    modalidad: 'placeholder',
    esFavorito: false,
    esReciente: false,
    icono: 'Wind',
    estado: 'desarrollo',
    status: 'soon',
    allowedRoles: ['Residente', 'Administrador', 'Docente', 'Médico del Servicio'],
    keywords: ['ventilacion', 'mecanica', 'respirador', 'destete', 'weaning', 'modo'],
    gobernanza: {
      estadoEditorial: 'Borrador',
      version: '0.0.5',
      fechaCreacion: '2026-06-20',
      fechaActualizacion: '2026-06-20',
      fechaRevisionClinica: '2026-06-20',
      proximaFechaRevision: '2026-09-20',
      fuenteBibliografica: 'Guías de la American Thoracic Society (ATS).',
      responsableRevision: 'Comité de Terapia Intensiva',
      historialCambios: [],
      esDesactualizado: false
    }
  },
  {
    id: 'tool-protocolos-futuros',
    slug: 'protocolos-futuros',
    nombre: 'Protocolos y Algoritmos',
    descripcion: 'Módulo planificado para la visualización interactiva de flujogramas de decisión del servicio.',
    ruta: '',
    categoria: 'clinica',
    categoryId: 'cat-protocolos',
    modalidad: 'placeholder',
    esFavorito: false,
    esReciente: false,
    icono: 'ShieldCheck',
    estado: 'desarrollo',
    status: 'soon',
    allowedRoles: ['Residente', 'Administrador', 'Docente', 'Médico del Servicio'],
    keywords: ['futuro', 'protocolo', 'algoritmo', 'guia'],
    gobernanza: {
      estadoEditorial: 'Borrador',
      version: '0.0.1',
      fechaCreacion: '2026-07-29',
      fechaActualizacion: '2026-07-29',
      fechaRevisionClinica: '2026-07-29',
      proximaFechaRevision: '2026-12-29',
      fuenteBibliografica: 'Protocolos internos del servicio.',
      responsableRevision: 'Comité Editorial',
      historialCambios: [],
      esDesactualizado: false
    }
  }
];
