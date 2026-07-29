export type Rol =
  | 'Administrador'
  | 'Coordinador Académico'
  | 'Docente'
  | 'Editor Médico'
  | 'Médico del Servicio'
  | 'Residente'
  | 'Invitado';

export type EstadoUsuario = 'Pendiente' | 'Aprobado' | 'Suspendido' | 'Rechazado';

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: Rol;
  estado: EstadoUsuario;
  especialidad?: string;
  cargo?: string;
  fechaRegistro: string;
  avatarUrl?: string;
}

export type CategoriaSlug = 'clinica' | 'academia' | 'servicio' | 'gestion' | 'futura';

export interface CategoriaConfig {
  id: string; // Stable category identifier (e.g., 'cat-clinica')
  slug: CategoriaSlug;
  nombre: string;
  descripcion: string;
  path?: string; // Ruta URL de la categoría (ej. 'diagnostico-exploracion')
}

export type ModalidadIntegracion = 'internal' | 'embedded' | 'external' | 'placeholder' | 'disabled';

export type EstadoEditorial = 'Borrador' | 'En revisión' | 'Publicado' | 'Archivado' | 'Desactualizado';

export interface HistorialCambios {
  fecha: string;
  autor: string;
  descripcion: string;
}

export interface GobernanzaClinica {
  estadoEditorial: EstadoEditorial;
  version: string;
  fechaCreacion: string;
  fechaActualizacion: string;
  fechaRevisionClinica: string;
  proximaFechaRevision: string;
  fuenteBibliografica: string;
  responsableRevision: string; // role/entity responsible, e.g. 'Comité de Ultrasonografía'
  historialCambios: HistorialCambios[];
  esDesactualizado: boolean;
}

export type CategoriaHerramienta = CategoriaSlug;

export interface Herramienta {
  id: string;
  nombre: string;
  descripcion: string;
  ruta: string;
  categoria: CategoriaHerramienta;
  esFavorito?: boolean;
  esReciente?: boolean;
  icono: string; // Nombre del icono de Lucide
  estado?: 'disponible' | 'provisional' | 'desarrollo'; // Legacy compatibility
  // New structural fields for scalability
  slug?: string;
  categoryId?: string;
  modalidad?: ModalidadIntegracion;
  allowedRoles?: Rol[];
  status?: 'active' | 'demo' | 'soon' | 'hidden'; // Feature flag
  keywords?: string[];
  gobernanza?: GobernanzaClinica;
}

export type Permiso =
  | 'view_tools'
  | 'view_academy'
  | 'manage_academic_content'
  | 'review_clinical_content'
  | 'publish_announcements'
  | 'manage_documents'
  | 'manage_users'
  | 'view_administration';

export const ROL_PERMISOS: Record<Rol, Permiso[]> = {
  Administrador: [
    'view_tools',
    'view_academy',
    'manage_academic_content',
    'review_clinical_content',
    'publish_announcements',
    'manage_documents',
    'manage_users',
    'view_administration'
  ],
  'Coordinador Académico': [
    'view_tools',
    'view_academy',
    'manage_academic_content',
    'publish_announcements',
    'manage_documents'
  ],
  Docente: [
    'view_tools',
    'view_academy',
    'manage_academic_content',
    'manage_documents'
  ],
  'Editor Médico': [
    'view_tools',
    'view_academy',
    'review_clinical_content',
    'manage_documents'
  ],
  'Médico del Servicio': [
    'view_tools',
    'view_academy'
  ],
  Residente: [
    'view_tools',
    'view_academy'
  ],
  Invitado: []
};

export const checkPermission = (rol: Rol, permiso: Permiso): boolean => {
  const permisos = ROL_PERMISOS[rol];
  return permisos ? permisos.includes(permiso) : false;
};

export interface Widget {
  id: string;
  titulo: string;
  descripcion?: string;
  tipo: string; // 'avisos' | 'accesos_rapidos' | 'favoritos' | 'recientes' | 'actividades' | 'progreso' | 'admin_solicitudes'
  visibleParaRoles: Rol[];
  tamano: 'sm' | 'md' | 'lg' | 'full'; // md = mitad, lg = 2/3, full = completo
}

export type PrioridadAviso = 'Informativo' | 'Importante' | 'Urgente';

export interface Aviso {
  id: string;
  titulo: string;
  contenido: string;
  prioridad: PrioridadAviso;
  fechaPublicacion: string;
  autor: string;
}

export interface Curso {
  id: string;
  titulo: string;
  descripcion: string;
  portada?: string;
  progreso?: number; // Porcentaje 0-100
  modulos?: Modulo[];
}

export interface Modulo {
  id: string;
  cursoId: string;
  titulo: string;
  descripcion?: string;
  orden: number;
  lecciones?: Leccion[];
}

export interface Leccion {
  id: string;
  moduloId: string;
  titulo: string;
  completada?: boolean;
  duracionMinutos: number;
  recursos?: RecursoAcademico[];
}

export type TipoRecurso = 'PDF' | 'Word' | 'PowerPoint' | 'Excel' | 'Imagen' | 'Video' | 'Enlace';

export interface RecursoAcademico {
  id: string;
  leccionId: string;
  titulo: string;
  tipo: TipoRecurso;
  url: string;
  esDescargable: boolean;
}

export type TipoPregunta = 'seleccion_unica' | 'seleccion_multiple' | 'verdadero_falso';

export interface Pregunta {
  id: string;
  cuestionarioId: string;
  texto: string;
  tipo: TipoPregunta;
  opciones: string[];
  respuestaCorrecta: string | string[]; // Índice de la opción o array de índices
  retroalimentacion?: string;
}

export interface Cuestionario {
  id: string;
  cursoId?: string;
  titulo: string;
  descripcion: string;
  preguntas: Pregunta[];
  tiempoLimiteMinutos?: number;
  completado?: boolean;
  notaMaxima: number;
  notaObtenida?: number;
}

export interface Documento {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  tipo: string; // pdf, docx, xlsx, pptx, etc.
  url: string;
  fechaSubida: string;
  tamanoBytes: number;
}

export interface ActividadAcademica {
  id: string;
  titulo: string;
  descripcion: string;
  tipo: 'Sesión General' | 'Caso Clínico' | 'Club de Revistas' | 'Taller' | 'Clase Residente';
  fecha: string;
  hora: string;
  expositor: string;
  lugar: string;
}
