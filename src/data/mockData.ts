import type { 
  Usuario, 
  Herramienta, 
  Aviso, 
  Curso, 
  ActividadAcademica, 
  Documento,
  Widget
} from '../types';
import { TOOLS_CONFIG } from './registry';

export const MOCK_USERS: Record<string, Usuario> = {
  admin: {
    id: 'usr-1',
    nombre: 'Dr. Carlos Mendoza',
    email: 'carlos.mendoza@hospitalalajuela.go.cr',
    rol: 'Administrador',
    estado: 'Aprobado',
    especialidad: 'Medicina Interna',
    cargo: 'Jefe de Servicio / Docente',
    fechaRegistro: '2026-01-10',
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=120'
  },
  resident: {
    id: 'usr-2',
    nombre: 'Dra. Ana Rodríguez',
    email: 'ana.rodriguez@hospitalalajuela.go.cr',
    rol: 'Residente',
    estado: 'Aprobado',
    especialidad: 'Medicina Interna',
    cargo: 'Residente de Tercer Año (R3)',
    fechaRegistro: '2026-02-15',
    avatarUrl: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=120'
  },
  docente: {
    id: 'usr-3',
    nombre: 'Dr. Jorge Esquivel',
    email: 'jorge.esquivel@hospitalalajuela.go.cr',
    rol: 'Docente',
    estado: 'Aprobado',
    especialidad: 'Cardiología',
    cargo: 'Coordinador del Posgrado',
    fechaRegistro: '2026-01-15',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=120'
  },
  medico: {
    id: 'usr-4',
    nombre: 'Dra. Lucía Blanco',
    email: 'lucia.blanco@hospitalalajuela.go.cr',
    rol: 'Médico del Servicio',
    estado: 'Aprobado',
    especialidad: 'Medicina Interna',
    cargo: 'Médico Asistente Especialista',
    fechaRegistro: '2026-03-01'
  },
  pendiente: {
    id: 'usr-5',
    nombre: 'Dr. Ramón Gómez',
    email: 'ramon.gomez@gmail.com',
    rol: 'Invitado',
    estado: 'Pendiente',
    fechaRegistro: '2026-07-28'
  }
};

export const MOCK_HERRAMIENTAS: Herramienta[] = TOOLS_CONFIG;

export const MOCK_AVISOS: Aviso[] = [
  {
    id: 'a-1',
    titulo: 'Reunión General del Servicio y Entrega de Turno',
    contenido: 'Este jueves 30 de julio a las 07:00 AM se llevará a cabo la reunión obligatoria de organización mensual en el aula académica. Se revisarán los nuevos roles de guardia y la distribución de camas de cuidados intermedios.',
    prioridad: 'Urgente',
    fechaPublicacion: '2026-07-28',
    autor: 'Dr. Carlos Mendoza (Jefatura)'
  },
  {
    id: 'a-2',
    titulo: 'Actualización de Protocolo de Aislamiento por Multirresistentes',
    contenido: 'Se ha publicado el nuevo flujograma institucional para la gestión de pacientes con aislamiento por enterobacterias productoras de carbapenemasas (EPC). Favor revisar el documento adjunto en la sección de documentos.',
    prioridad: 'Importante',
    fechaPublicacion: '2026-07-27',
    autor: 'Comité de Infecciones / Enfermería'
  },
  {
    id: 'a-3',
    titulo: 'Convocatoria a Exposición de Casos Clínicos - R2/R3',
    contenido: 'Se recuerda a todos los residentes que deben enviar sus resúmenes de casos clínicos seleccionados para la sesión de agosto a más tardar el próximo viernes. La plantilla de envío está disponible en PRISMA Academia.',
    prioridad: 'Informativo',
    fechaPublicacion: '2026-07-25',
    autor: 'Dr. Jorge Esquivel'
  }
];

export const MOCK_CURSOS: Curso[] = [
  {
    id: 'c-1',
    titulo: 'Fundamentos de POCUS en Medicina Interna',
    descripcion: 'Curso teórico-práctico de ecografía clínica a pie de cama. Aprende a obtener las principales ventanas cardiacas, pulmonares y abdominales, y a realizar mediciones volumétricas básicas.',
    portada: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400',
    progreso: 65,
    modulos: [
      {
        id: 'm-1',
        cursoId: 'c-1',
        titulo: 'Módulo 1: Principios Físicos e Instrumentación',
        orden: 1,
        lecciones: [
          { id: 'l-1', moduloId: 'm-1', titulo: 'Conceptos básicos del ultrasonido y tipos de transductores', completada: true, duracionMinutos: 25 },
          { id: 'l-2', moduloId: 'm-1', titulo: 'Optimización de imagen: Ganancia, profundidad y foco', completada: true, duracionMinutos: 15 },
          { id: 'l-3', moduloId: 'm-1', titulo: 'Artefactos comunes en ecografía y su utilidad clínica', completada: true, duracionMinutos: 20 }
        ]
      },
      {
        id: 'm-2',
        cursoId: 'c-1',
        titulo: 'Módulo 2: Ecografía Pulmonar',
        orden: 2,
        lecciones: [
          { id: 'l-4', moduloId: 'm-2', titulo: 'Protocolo BLUE: Identificación de ventana y deslizamiento pleural', completada: true, duracionMinutos: 30 },
          { id: 'l-5', moduloId: 'm-2', titulo: 'Líneas A, Líneas B y Síndrome Alvéolo-Intersticial', completada: false, duracionMinutos: 25 },
          { id: 'l-6', moduloId: 'm-2', titulo: 'Derrame pleural y consolidaciones pulmonares', completada: false, duracionMinutos: 35 }
        ]
      },
      {
        id: 'm-3',
        cursoId: 'c-1',
        titulo: 'Módulo 3: POCUS Cardiaco Focalizado',
        orden: 3,
        lecciones: [
          { id: 'l-7', moduloId: 'm-3', titulo: 'Ventana eje largo paraesternal y eje corto paraesternal', completada: false, duracionMinutos: 40 },
          { id: 'l-8', moduloId: 'm-3', titulo: 'Ventana apical de 4 cámaras y subxifoidea', completada: false, duracionMinutos: 35 }
        ]
      }
    ]
  },
  {
    id: 'c-2',
    titulo: 'Manejo Avanzado del Choque en Cuidados Intermedios',
    descripcion: 'Revisión actualizada de la fisiopatología, clasificación y manejo guiado por metas de los distintos estados de choque en la unidad de intermedios del hospital.',
    portada: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=400',
    progreso: 0,
    modulos: [
      {
        id: 'm-201',
        cursoId: 'c-2',
        titulo: 'Módulo 1: Fisiología Cardiovascular Aplicada',
        orden: 1,
        lecciones: [
          { id: 'l-201', moduloId: 'm-201', titulo: 'Determinantes del gasto cardiaco y acoplamiento ventrículo-arterial', completada: false, duracionMinutos: 45 },
          { id: 'l-202', moduloId: 'm-201', titulo: 'Fisiopatología del choque séptico, cardiogénico y obstructivo', completada: false, duracionMinutos: 30 }
        ]
      }
    ]
  }
];

export const MOCK_ACTIVIDADES: ActividadAcademica[] = [
  {
    id: 'act-1',
    titulo: 'Fisiopatología del Choque Séptico y Nuevas Guías',
    descripcion: 'Discusión interactiva sobre la reanimación con fluidos y el inicio temprano de vasopresores en choque séptico.',
    tipo: 'Sesión General',
    fecha: '2026-07-29',
    hora: '07:30 AM',
    expositor: 'Dra. Ana Rodríguez (R3)',
    lugar: 'Aula de Medicina Interna (3er Piso)'
  },
  {
    id: 'act-2',
    titulo: 'Presentación de Caso: Glomerulonefritis Rápidamente Progresiva',
    descripcion: 'Discusión de caso clínico interesante de paciente ingresado en camas de nefrología del servicio.',
    tipo: 'Caso Clínico',
    fecha: '2026-07-31',
    hora: '11:00 AM',
    expositor: 'Dr. Luis Diego Brenes (Asistente de Nefrología)',
    lugar: 'Auditorio del Hospital San Rafael'
  },
  {
    id: 'act-3',
    titulo: 'Lectura Crítica: Estudio de Vasopresina en Cirrosis e Injuria Renal',
    descripcion: 'Análisis metodológico del ensayo clínico aleatorizado de vasopresina contra terlipresina.',
    tipo: 'Club de Revistas',
    fecha: '2026-08-04',
    hora: '08:00 AM',
    expositor: 'Dr. Jorge Esquivel',
    lugar: 'Aula de Medicina Interna'
  }
];

export const MOCK_DOCUMENTOS: Documento[] = [
  {
    id: 'doc-1',
    nombre: 'Guía Rápida de Aislamiento de Microorganismos Multirresistentes.pdf',
    descripcion: 'Protocolo de precauciones de aislamiento por contacto del Servicio de Medicina, revisado en Julio 2026.',
    categoria: 'Normativas y Protocolos',
    tipo: 'pdf',
    url: '#',
    fechaSubida: '2026-07-27',
    tamanoBytes: 1240000
  },
  {
    id: 'doc-2',
    nombre: 'Rol de Guardias Medicina Interna - Agosto 2026.xlsx',
    descripcion: 'Distribución oficial de guardias y turnos de especialistas y residentes para el próximo mes.',
    categoria: 'Distribución y Roles',
    tipo: 'xlsx',
    url: '#',
    fechaSubida: '2026-07-26',
    tamanoBytes: 450000
  },
  {
    id: 'doc-3',
    nombre: 'Manual Académico del Posgrado de Medicina Interna CCSS.pdf',
    descripcion: 'Reglamento y plan de estudios de la especialidad en Medicina Interna de la Universidad de Costa Rica / CCSS.',
    categoria: 'Académico',
    tipo: 'pdf',
    url: '#',
    fechaSubida: '2026-01-15',
    tamanoBytes: 3800000
  }
];

export const WIDGETS_POR_ROL: Record<string, Widget[]> = {
  Administrador: [
    { id: 'w-solicitudes', titulo: 'Solicitudes de Acceso Pendientes', tipo: 'admin_solicitudes', visibleParaRoles: ['Administrador'], tamano: 'full' },
    { id: 'w-avisos', titulo: 'Avisos del Servicio', tipo: 'avisos', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Editor Médico', 'Médico del Servicio', 'Residente'], tamano: 'lg' },
    { id: 'w-accesos', titulo: 'Accesos Rápidos', tipo: 'accesos_rapidos', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Editor Médico', 'Médico del Servicio', 'Residente'], tamano: 'sm' },
    { id: 'w-actividades', titulo: 'Próximas Actividades Académicas', tipo: 'actividades', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Residente'], tamano: 'md' },
    { id: 'w-favoritos', titulo: 'Herramientas Clínicas Favoritas', tipo: 'favoritos', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Editor Médico', 'Médico del Servicio', 'Residente'], tamano: 'md' }
  ],
  Residente: [
    { id: 'w-avisos', titulo: 'Avisos Importantes', tipo: 'avisos', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Editor Médico', 'Médico del Servicio', 'Residente'], tamano: 'md' },
    { id: 'w-progreso', titulo: 'Tu Progreso Académico', tipo: 'progreso', visibleParaRoles: ['Residente'], tamano: 'md' },
    { id: 'w-actividades', titulo: 'Actividades de la Semana', tipo: 'actividades', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Residente'], tamano: 'lg' },
    { id: 'w-accesos', titulo: 'Enlaces Rápidos', tipo: 'accesos_rapidos', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Editor Médico', 'Médico del Servicio', 'Residente'], tamano: 'sm' },
    { id: 'w-favoritos', titulo: 'Tus Herramientas', tipo: 'favoritos', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Editor Médico', 'Médico del Servicio', 'Residente'], tamano: 'full' }
  ],
  Docente: [
    { id: 'w-avisos', titulo: 'Avisos del Servicio', tipo: 'avisos', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Editor Médico', 'Médico del Servicio', 'Residente'], tamano: 'lg' },
    { id: 'w-accesos', titulo: 'Accesos Rápidos', tipo: 'accesos_rapidos', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Editor Médico', 'Médico del Servicio', 'Residente'], tamano: 'sm' },
    { id: 'w-actividades', titulo: 'Cronograma Académico', tipo: 'actividades', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Residente'], tamano: 'md' },
    { id: 'w-favoritos', titulo: 'Herramientas Recurrentes', tipo: 'favoritos', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Editor Médico', 'Médico del Servicio', 'Residente'], tamano: 'md' }
  ],
  'Médico del Servicio': [
    { id: 'w-avisos', titulo: 'Avisos del Servicio', tipo: 'avisos', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Editor Médico', 'Médico del Servicio', 'Residente'], tamano: 'lg' },
    { id: 'w-accesos', titulo: 'Accesos Rápidos', tipo: 'accesos_rapidos', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Editor Médico', 'Médico del Servicio', 'Residente'], tamano: 'sm' },
    { id: 'w-favoritos', titulo: 'Mis Herramientas', tipo: 'favoritos', visibleParaRoles: ['Administrador', 'Coordinador Académico', 'Docente', 'Editor Médico', 'Médico del Servicio', 'Residente'], tamano: 'full' }
  ]
};

export const MOCK_CUESTIONARIO_POCUS = {
  id: 'q-1',
  titulo: 'Autoevaluación de Ecografía Pulmonar',
  descripcion: 'Responde estas 3 preguntas básicas para comprobar tus conocimientos teóricos en ecografía pulmonar clínica.',
  notaMaxima: 100,
  preguntas: [
    {
      id: 'q-1-1',
      cuestionarioId: 'q-1',
      texto: '¿Cuál es el significado del hallazgo de "líneas B" difusas y bilaterales en ecografía pulmonar?',
      tipo: 'seleccion_unica' as const,
      opciones: [
        'Neumotórax con pérdida de deslizamiento pleural.',
        'Síndrome alvéolo-intersticial (congestión pulmonar, edema alveolar).',
        'Pulmón normal aireado con alta impedancia acústica.',
        'Consolidación subpleural lobar.'
      ],
      respuestaCorrecta: '1', // Índice 1 (segunda opción)
      retroalimentacion: 'Las líneas B representan artefactos de reverberación en cola de cometa causados por la expansión de los septos interlobulillares con líquido, lo cual es característico del síndrome alvéolo-intersticial.'
    },
    {
      id: 'q-1-2',
      cuestionarioId: 'q-1',
      texto: 'En el protocolo BLUE, el hallazgo de un "Punto de Pulmón" (Lung Point) tiene una especificidad cercana al 100% para:',
      tipo: 'seleccion_unica' as const,
      opciones: [
        'Embolismo pulmonar agudo.',
        'Neumotórax.',
        'Derrame pleural loculado.',
        'Neumonía bacteriana lobar.'
      ],
      respuestaCorrecta: '1', // Índice 1 (segunda opción)
      retroalimentacion: 'El Punto de Pulmón es la zona física de transición donde el pulmón colapsado contacta de nuevo la pared torácica al inspirar, confirmando neumotórax.'
    },
    {
      id: 'q-1-3',
      cuestionarioId: 'q-1',
      texto: 'La presencia de deslizamiento pleural (lung sliding) normal excluye por completo la existencia de neumotórax en la zona evaluada.',
      tipo: 'verdadero_falso' as const,
      opciones: [
        'Verdadero',
        'Falso'
      ],
      respuestaCorrecta: '0', // Índice 0 (Verdadero)
      retroalimentacion: 'Si hay deslizamiento pleural (desplazamiento relativo de pleura visceral contra parietal), no puede haber aire libre separándolas en ese punto, excluyendo el neumotórax allí.'
    }
  ]
};
