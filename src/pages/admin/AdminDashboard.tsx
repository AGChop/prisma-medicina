import React, { useState } from 'react';
import { useRole } from '../../context/RoleContext';
import { 
  ShieldAlert, 
  Users, 
  Settings, 
  Activity, 
  Megaphone, 
  Check,
  X,
  Plus,
  Trash
} from 'lucide-react';
import { Disclaimer } from '../../components/Disclaimer';
import { MOCK_AVISOS, MOCK_HERRAMIENTAS } from '../../data/mockData';
import { checkPermission } from '../../utils/permissions';

export const AdminDashboard: React.FC = () => {
  const { rol } = useRole();
  const [activeTab, setActiveTab] = useState<'usuarios' | 'herramientas' | 'avisos' | 'configuracion'>('usuarios');
  
  // Datos locales para simular cambios
  const [solicitudes, setSolicitudes] = useState([
    { id: 'req-1', nombre: 'Dr. Ramón Gómez', email: 'ramon.gomez@gmail.com', cargo: 'Médico General', fecha: '2026-07-28' },
    { id: 'req-2', nombre: 'Dra. María Vargas', email: 'maria.vargas@ccss.sa.cr', cargo: 'Residente R1', fecha: '2026-07-27' },
    { id: 'req-3', nombre: 'Dra. Pilar Méndez', email: 'pilar.mendez@hospitalalajuela.go.cr', cargo: 'Especialista Cardiología', fecha: '2026-07-25' }
  ]);

  const [avisosLocales, setAvisosLocales] = useState(MOCK_AVISOS);
  const [nuevoAvisoTitulo, setNuevoAvisoTitulo] = useState('');
  const [nuevoAvisoContenido, setNuevoAvisoContenido] = useState('');
  const [nuevoAvisoPrioridad, setNuevoAvisoPrioridad] = useState<'Informativo' | 'Importante' | 'Urgente'>('Informativo');

  const [configGlobal, setConfigGlobal] = useState({
    nombrePlataforma: 'PRISMA Medicina',
    hospital: 'Hospital San Rafael de Alajuela',
    servicio: 'Servicio de Medicina',
    modoMantenimiento: false
  });

  const handleAprobar = (id: string, nombre: string) => {
    setSolicitudes(prev => prev.filter(s => s.id !== id));
    alert(`La cuenta de ${nombre} ha sido aprobada y se le ha enviado una notificación de acceso.`);
  };

  const handleRechazar = (id: string, nombre: string) => {
    setSolicitudes(prev => prev.filter(s => s.id !== id));
    alert(`La solicitud de ${nombre} ha sido denegada.`);
  };

  const handleCrearAviso = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevoAvisoTitulo || !nuevoAvisoContenido) return;
    
    const nuevo = {
      id: `a-${Date.now()}`,
      titulo: nuevoAvisoTitulo,
      contenido: nuevoAvisoContenido,
      prioridad: nuevoAvisoPrioridad,
      fechaPublicacion: new Date().toISOString().split('T')[0],
      autor: 'Administración / Jefatura'
    };

    setAvisosLocales([nuevo, ...avisosLocales]);
    setNuevoAvisoTitulo('');
    setNuevoAvisoContenido('');
    alert('Aviso publicado con éxito en la demo.');
  };

  const handleEliminarAviso = (id: string) => {
    setAvisosLocales(prev => prev.filter(a => a.id !== id));
  };

  // Si el rol activo en la demo no tiene permiso de administración, denegar el paso visualmente
  if (!checkPermission(rol, 'view_administration')) {
    return (
      <div className="max-w-xl mx-auto py-12 px-4 flex flex-col gap-6 text-center items-center">
        <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-950/50 flex items-center justify-center border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 mb-2">
          <ShieldAlert className="w-9 h-9" />
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-display font-extrabold text-2xl text-slate-850 dark:text-slate-100">
            Acceso Restringido
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Esta sección es exclusiva para usuarios con el rol de **Administrador**. 
            Actualmente tu rol de demo está configurado como **"{rol}"**.
          </p>
        </div>
        <div className="p-4 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-650 dark:text-slate-400 leading-normal max-w-sm">
          <strong>Tip de la Demo:</strong> Cambia tu rol a **"Administrador"** en el selector flotante del encabezado superior para poder visualizar y probar este panel administrativo.
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      
      {/* Selector de subpestaña */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 rounded-2xl flex flex-wrap gap-1 shadow-xs">
        {[
          { id: 'usuarios', label: 'Gestión de Usuarios', icon: <Users className="w-4 h-4" /> },
          { id: 'herramientas', label: 'Herramientas Clínicas', icon: <Activity className="w-4 h-4" /> },
          { id: 'avisos', label: 'Tablón de Avisos', icon: <Megaphone className="w-4 h-4" /> },
          { id: 'configuracion', label: 'Configuración Global', icon: <Settings className="w-4 h-4" /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center justify-center gap-2 flex-1 py-2.5 min-w-32 rounded-xl text-xs font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-prisma-violet text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Contenido de la pestaña activa */}
      <div className="flex flex-col gap-6">
        
        {/* PESTAÑA: USUARIOS PENDIENTES */}
        {activeTab === 'usuarios' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 flex items-center gap-2">
              <Users className="w-5 h-5 text-prisma-violet" />
              <span>Solicitudes de Acceso Recibidas ({solicitudes.length})</span>
            </h3>

            {solicitudes.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-450 italic py-6 text-center">
                No hay solicitudes pendientes en este momento.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {solicitudes.map((s) => (
                  <div key={s.id} className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-800 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-100">{s.nombre}</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{s.email} &bull; {s.cargo}</span>
                      <span className="text-xxs text-slate-400">Solicitado: {s.fecha}</span>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                      <button
                        onClick={() => handleAprobar(s.id, s.nombre)}
                        className="flex-grow sm:flex-grow-0 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow-xs"
                      >
                        <Check className="w-4 h-4" />
                        <span>Aprobar</span>
                      </button>
                      <button
                        onClick={() => handleRechazar(s.id, s.nombre)}
                        className="flex-grow sm:flex-grow-0 px-3.5 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950/20 text-slate-700 dark:text-slate-350 hover:text-red-600 dark:hover:text-red-400 rounded-lg text-xs font-bold flex items-center justify-center gap-1"
                      >
                        <X className="w-4 h-4" />
                        <span>Rechazar</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PESTAÑA: HERRAMIENTAS */}
        {activeTab === 'herramientas' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 flex items-center gap-2">
              <Activity className="w-5 h-5 text-medteal-600" />
              <span>Configuración de Herramientas del Catálogo</span>
            </h3>
            
            <div className="flex flex-col gap-3">
              {MOCK_HERRAMIENTAS.map((h) => (
                <div key={h.id} className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-800 rounded-xl flex items-center justify-between gap-4">
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-100">{h.nombre}</span>
                      <span className={`text-xxs px-2 py-0.5 rounded-full font-bold uppercase ${h.estado === 'provisional' ? 'bg-medteal-100 dark:bg-medteal-950 text-medteal-800 dark:text-medteal-300' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}>
                        {h.estado}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-lg">{h.descripcion}</p>
                  </div>
                  <button 
                    onClick={() => alert(`Edición de la herramienta "${h.nombre}" (Simulada). En la Fase 2 podrás editar el JSON de configuración.`)}
                    className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-650 dark:text-slate-300 hover:text-prisma-violet rounded-lg text-xs font-semibold"
                  >
                    Configurar
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PESTAÑA: AVISOS */}
        {activeTab === 'avisos' && (
          <div className="grid md:grid-cols-3 gap-6">
            {/* Formulario nuevo aviso */}
            <div className="md:col-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex flex-col gap-4">
              <h4 className="font-display font-bold text-base text-slate-855 dark:text-slate-100 flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-prisma-violet" />
                <span>Nuevo Aviso</span>
              </h4>
              <form onSubmit={handleCrearAviso} className="flex flex-col gap-3.5">
                <div className="flex flex-col gap-1">
                  <label className="text-xxs font-bold text-slate-500 uppercase">Título *</label>
                  <input 
                    type="text" 
                    required 
                    value={nuevoAvisoTitulo}
                    onChange={(e) => setNuevoAvisoTitulo(e.target.value)}
                    placeholder="Ej: Roles de guardia"
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-prisma-violet"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xxs font-bold text-slate-500 uppercase">Prioridad *</label>
                  <select 
                    value={nuevoAvisoPrioridad}
                    onChange={(e) => setNuevoAvisoPrioridad(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-prisma-violet text-slate-800 dark:text-slate-100"
                  >
                    <option value="Informativo">Informativo</option>
                    <option value="Importante">Importante</option>
                    <option value="Urgente">Urgente</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xxs font-bold text-slate-500 uppercase">Contenido *</label>
                  <textarea 
                    rows={4} 
                    required 
                    value={nuevoAvisoContenido}
                    onChange={(e) => setNuevoAvisoContenido(e.target.value)}
                    placeholder="Escribe el mensaje aquí..."
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-prisma-violet resize-none"
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full py-2 bg-prisma-violet hover:bg-purple-700 text-white font-bold text-xs rounded-lg shadow-sm"
                >
                  Publicar Aviso
                </button>
              </form>
            </div>

            {/* Listado de avisos */}
            <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex flex-col gap-4">
              <h4 className="font-display font-bold text-base text-slate-855 dark:text-slate-100 flex items-center gap-2">
                <Megaphone className="w-4.5 h-4.5 text-medblue-750" />
                <span>Lista de Avisos Publicados ({avisosLocales.length})</span>
              </h4>
              <div className="flex flex-col gap-4">
                {avisosLocales.map((a) => (
                  <div key={a.id} className="p-4 bg-slate-50 dark:bg-slate-855 border border-slate-150 dark:border-slate-800 rounded-xl flex justify-between items-start gap-4">
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{a.titulo}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${a.prioridad === 'Urgente' ? 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-300' : a.prioridad === 'Importante' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300' : 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300'}`}>
                          {a.prioridad}
                        </span>
                      </div>
                      <p className="text-xxs text-slate-500 dark:text-slate-400 line-clamp-2">{a.contenido}</p>
                    </div>
                    <button 
                      onClick={() => handleEliminarAviso(a.id)}
                      className="p-1.5 text-slate-400 hover:text-red-650 hover:bg-slate-200 dark:hover:bg-slate-800 rounded transition-colors"
                      title="Eliminar aviso"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PESTAÑA: CONFIGURACION */}
        {activeTab === 'configuracion' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4 max-w-xl">
            <h3 className="font-display font-bold text-lg text-slate-855 dark:text-slate-100 flex items-center gap-2">
              <Settings className="w-5 h-5 text-slate-650" />
              <span>Variables del Sistema</span>
            </h3>

            <div className="flex flex-col gap-4 mt-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-xxs font-bold text-slate-500 uppercase">Nombre de la Plataforma</label>
                <input 
                  type="text" 
                  value={configGlobal.nombrePlataforma} 
                  onChange={(e) => setConfigGlobal({...configGlobal, nombrePlataforma: e.target.value})}
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-prisma-violet text-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xxs font-bold text-slate-500 uppercase">Hospital Sede</label>
                <input 
                  type="text" 
                  value={configGlobal.hospital} 
                  onChange={(e) => setConfigGlobal({...configGlobal, hospital: e.target.value})}
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-prisma-violet text-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl mt-2">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">Modo Mantenimiento</span>
                  <span className="text-xxs text-slate-450">Deshabilita el acceso de usuarios no administradores.</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={configGlobal.modoMantenimiento} 
                  onChange={(e) => setConfigGlobal({...configGlobal, modoMantenimiento: e.target.checked})}
                  className="w-4.5 h-4.5 rounded border-slate-300 text-prisma-violet focus:ring-prisma-violet"
                />
              </div>

              <button 
                onClick={() => alert('Configuración guardada (Simulación).')}
                className="w-full py-2 bg-prisma-violet hover:bg-purple-700 text-white font-bold text-xs rounded-lg shadow-sm mt-2"
              >
                Guardar Configuración Global
              </button>
            </div>
          </div>
        )}

      </div>

      <Disclaimer />
    </div>
  );
};
