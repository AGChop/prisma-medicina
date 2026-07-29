import React from 'react';
import { useRole } from '../../context/RoleContext';
import { MOCK_USERS } from '../../data/mockData';
import { Mail, Calendar, Key, Award } from 'lucide-react';
import { Disclaimer } from '../../components/Disclaimer';

export const Perfil: React.FC = () => {
  const { rol } = useRole();

  // Mapear rol activo a un usuario mockeado
  const getActiveUser = () => {
    switch (rol) {
      case 'Administrador': return MOCK_USERS.admin;
      case 'Docente':
      case 'Coordinador Académico': return MOCK_USERS.docente;
      case 'Médico del Servicio': return MOCK_USERS.medico;
      case 'Invitado': return MOCK_USERS.pendiente;
      default: return MOCK_USERS.resident;
    }
  };

  const activeUser = getActiveUser();

  return (
    <div className="flex flex-col gap-6">
      
      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Columna Izquierda: Tarjeta de Perfil */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex flex-col items-center gap-4 text-center">
          {activeUser.avatarUrl ? (
            <img 
              src={activeUser.avatarUrl} 
              alt={activeUser.nombre} 
              className="w-24 h-24 rounded-full object-cover border-2 border-medblue-700/20" 
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-850 text-slate-700 dark:text-slate-300 flex items-center justify-center font-bold uppercase text-3xl border border-slate-200 dark:border-slate-800">
              {activeUser.nombre.charAt(0)}
            </div>
          )}

          <div className="flex flex-col gap-1">
            <h3 className="font-display font-extrabold text-lg text-slate-855 dark:text-slate-100">
              {activeUser.nombre}
            </h3>
            <span className="text-xs font-bold text-medblue-750 dark:text-medteal-400 uppercase tracking-wider">
              {rol}
            </span>
          </div>

          <div className="w-full h-px bg-slate-150 dark:bg-slate-800 my-2"></div>

          <div className="flex flex-col gap-3 w-full text-left text-xs text-slate-600 dark:text-slate-400">
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <span className="truncate">{activeUser.email}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Award className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <span>Especialidad: {activeUser.especialidad || 'General'}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <span>Registro: {activeUser.fechaRegistro}</span>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Opciones / Configuración Ficticia (2/3 de pantalla) */}
        <div className="md:col-span-2 flex flex-col gap-6">
          
          {/* Tarjeta de Permisos según Rol */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex flex-col gap-4">
            <h3 className="font-display font-bold text-base text-slate-850 dark:text-slate-100 flex items-center gap-2">
              <Key className="w-4.5 h-4.5 text-medblue-700" />
              <span>Credenciales y Roles asignados</span>
            </h3>

            <div className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col gap-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Estado de cuenta:</span>
                <strong className="text-emerald-600 uppercase">Aprobado / Activo</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Nivel de acceso:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{rol}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Sede hospitalaria:</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200">Hospital San Rafael de Alajuela</span>
              </div>
            </div>
          </div>

          {/* Opciones de Seguridad y Contraseña */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex flex-col gap-4">
            <h3 className="font-display font-bold text-base text-slate-850 dark:text-slate-100">
              Configuración de Seguridad
            </h3>
            
            <form onSubmit={(e) => { e.preventDefault(); alert('Contraseña cambiada (Simulación).'); }} className="flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xxs font-bold text-slate-500 uppercase">Nueva Contraseña</label>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-medblue-700 dark:focus:border-medteal-500"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xxs font-bold text-slate-500 uppercase">Confirmar Contraseña</label>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-medblue-700 dark:focus:border-medteal-500"
                  />
                </div>
              </div>
              <button 
                type="submit" 
                className="px-4 py-2 bg-medblue-700 hover:bg-medblue-800 text-white rounded-lg text-xs font-bold w-fit shadow-sm"
              >
                Actualizar Seguridad
              </button>
            </form>
          </div>

        </div>

      </div>

      <Disclaimer />
    </div>
  );
};
