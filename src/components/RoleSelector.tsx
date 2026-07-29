import React from 'react';
import { Shield } from 'lucide-react';
import { useRole } from '../context/RoleContext';
import type { Rol } from '../types';

const ROLES_DEMO: Rol[] = [
  'Residente',
  'Administrador',
  'Docente',
  'Médico del Servicio',
  'Coordinador Académico',
  'Invitado'
];

export const RoleSelector: React.FC = () => {
  const { rol, setRol } = useRole();

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-medblue-50/80 dark:bg-slate-800/80 border border-medblue-100 dark:border-slate-700 rounded-lg shadow-sm">
      <div className="flex items-center gap-1.5 text-xs text-medblue-800 dark:text-slate-300 font-semibold uppercase tracking-wider">
        <Shield className="w-3.5 h-3.5 text-medblue-600 dark:text-medblue-400" />
        <span>Rol Demo:</span>
      </div>
      <select
        value={rol}
        onChange={(e) => setRol(e.target.value as Rol)}
        className="text-sm font-medium bg-transparent border-none text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-0 cursor-pointer py-0 pr-8 pl-0"
        title="Cambiar rol para ver diferentes dashboards y vistas"
      >
        {ROLES_DEMO.map((r) => (
          <option 
            key={r} 
            value={r} 
            className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100"
          >
            {r}
          </option>
        ))}
      </select>
    </div>
  );
};
