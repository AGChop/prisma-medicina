import { useRole } from '../context/RoleContext';
import { MOCK_USERS } from '../data/mockData';
import type { Usuario, Rol } from '../types';

export const getActiveUserByRole = (rol: Rol): Usuario => {
  switch (rol) {
    case 'Administrador':
      return MOCK_USERS.admin;
    case 'Docente':
    case 'Coordinador Académico':
      return MOCK_USERS.docente;
    case 'Médico del Servicio':
    case 'Editor Médico':
      return MOCK_USERS.medico;
    case 'Invitado':
      return MOCK_USERS.pendiente;
    default:
      return MOCK_USERS.resident;
  }
};

export const useActiveUser = (): Usuario => {
  const { rol } = useRole();
  return getActiveUserByRole(rol);
};
