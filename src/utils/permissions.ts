import type { Rol, Permiso } from '../types';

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
