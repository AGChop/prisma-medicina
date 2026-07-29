import React, { useState, useEffect } from 'react';
import { useRole } from '../../context/RoleContext';
import { 
  MOCK_USERS, 
  MOCK_AVISOS, 
  MOCK_HERRAMIENTAS, 
  MOCK_ACTIVIDADES, 
  MOCK_CURSOS,
  WIDGETS_POR_ROL
} from '../../data/mockData';
import { searchService } from '../../services/SearchService';
import type { SearchResult } from '../../services/SearchService';
import { AvisoCard } from '../../components/AvisoCard';
import { 
  Search, 
  Activity, 
  BookOpen, 
  GraduationCap, 
  FileText, 
  Users, 
  Check, 
  X, 
  TrendingUp, 
  ArrowUpRight,
  Sparkles,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const { rol } = useRole();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [solicitudesPendientes, setSolicitudesPendientes] = useState([
    { id: 'usr-5', nombre: 'Dr. Ramón Gómez', email: 'ramon.gomez@gmail.com', cargo: 'Médico General', fecha: '2026-07-28' },
    { id: 'usr-6', nombre: 'Dra. María Vargas', email: 'maria.vargas@ccss.sa.cr', cargo: 'Residente R1', fecha: '2026-07-27' }
  ]);
  const [solicitudAccionada, setSolicitudAccionada] = useState<string | null>(null);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    setIsSearching(true);
    const timer = setTimeout(() => {
      searchService.search(searchQuery, { role: rol }).then(results => {
        setSearchResults(results);
        setIsSearching(false);
      });
    }, 200);
    return () => clearTimeout(timer);
  }, [searchQuery, rol]);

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
  const widgets = WIDGETS_POR_ROL[rol] || WIDGETS_POR_ROL['Residente'];

  const handleAprobarSolicitud = (id: string, nombre: string) => {
    setSolicitudesPendientes(prev => prev.filter(s => s.id !== id));
    setSolicitudAccionada(`Solicitud de ${nombre} aprobada con éxito.`);
    setTimeout(() => setSolicitudAccionada(null), 4000);
  };

  const handleRechazarSolicitud = (id: string, nombre: string) => {
    setSolicitudesPendientes(prev => prev.filter(s => s.id !== id));
    setSolicitudAccionada(`Solicitud de ${nombre} rechazada.`);
    setTimeout(() => setSolicitudAccionada(null), 4000);
  };



  // Renderizador dinámico de widgets
  const renderWidget = (tipo: string) => {
    switch (tipo) {
      case 'admin_solicitudes':
        return (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 flex items-center gap-2">
                <Users className="w-5 h-5 text-prisma-violet" />
                <span>Solicitudes de Acceso Pendientes ({solicitudesPendientes.length})</span>
              </h3>
              <span className="text-xxs font-bold bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 px-2.5 py-1 rounded-full uppercase">
                Requiere Acción
              </span>
            </div>
            
            {solicitudAccionada && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/25 text-emerald-800 dark:text-emerald-300 text-xs font-semibold rounded-lg">
                {solicitudAccionada}
              </div>
            )}

            {solicitudesPendientes.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-450 italic py-2">
                No hay solicitudes pendientes en este momento.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {solicitudesPendientes.map((s) => (
                  <div key={s.id} className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-100">{s.nombre}</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{s.email} &bull; {s.cargo}</span>
                      <span className="text-xxs text-slate-400">Solicitado: {s.fecha}</span>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                      <button
                        onClick={() => handleAprobarSolicitud(s.id, s.nombre)}
                        className="flex-grow sm:flex-grow-0 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow-sm transition-colors"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Aprobar</span>
                      </button>
                      <button
                        onClick={() => handleRechazarSolicitud(s.id, s.nombre)}
                        className="flex-grow sm:flex-grow-0 px-3 py-1.5 bg-slate-200 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950/20 text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Rechazar</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'avisos':
        return (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-medblue-700 dark:text-medteal-500" />
              <span>Avisos del Servicio</span>
            </h3>
            <div className="flex flex-col gap-3">
              {MOCK_AVISOS.map((aviso) => (
                <AvisoCard key={aviso.id} aviso={aviso} />
              ))}
            </div>
          </div>
        );

      case 'accesos_rapidos':
        return (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100">
              Enlaces Rápidos
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <Link 
                to="/app/academia" 
                className="p-3 bg-slate-50 hover:bg-medblue-50 dark:bg-slate-850 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col gap-2 transition-all hover:translate-y-[-1px] group"
              >
                <GraduationCap className="w-5 h-5 text-prisma-violet" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-medblue-750 dark:group-hover:text-medteal-400">PRISMA Academia</span>
              </Link>
              <Link 
                to="/app/documentos" 
                className="p-3 bg-slate-50 hover:bg-medblue-50 dark:bg-slate-850 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col gap-2 transition-all hover:translate-y-[-1px] group"
              >
                <FileText className="w-5 h-5 text-medteal-600 dark:text-medteal-400" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-medblue-750 dark:group-hover:text-medteal-400">Documentos</span>
              </Link>
              <Link 
                to="/app/gestion" 
                className="p-3 bg-slate-50 hover:bg-medblue-50 dark:bg-slate-850 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col gap-2 transition-all hover:translate-y-[-1px] group"
              >
                <BookOpen className="w-5 h-5 text-medblue-700 dark:text-medteal-500" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-medblue-750 dark:group-hover:text-medteal-400">Gestión Administrativa</span>
              </Link>
              <Link 
                to="/app/perfil" 
                className="p-3 bg-slate-50 hover:bg-medblue-50 dark:bg-slate-850 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col gap-2 transition-all hover:translate-y-[-1px] group"
              >
                <Users className="w-5 h-5 text-prisma-pink" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-medblue-750 dark:group-hover:text-medteal-400">Mi Configuración</span>
              </Link>
            </div>
          </div>
        );

      case 'actividades':
        return (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-prisma-pink" />
              <span>Cronograma Académico</span>
            </h3>
            <div className="flex flex-col gap-3">
              {MOCK_ACTIVIDADES.map((act) => (
                <div key={act.id} className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-800 rounded-xl flex gap-3.5 items-start">
                  <div className="px-2.5 py-1.5 bg-medblue-50 dark:bg-slate-800 border border-medblue-100 dark:border-slate-700 rounded-lg flex flex-col items-center justify-center text-center font-bold text-medblue-750 dark:text-medteal-400 flex-shrink-0 min-w-14">
                    <span className="text-xxs uppercase leading-none tracking-wider text-slate-400 dark:text-slate-500 font-semibold mb-0.5">Hora</span>
                    <span className="text-xs leading-none tracking-tight whitespace-nowrap">{act.hora.split(' ')[0]}</span>
                    <span className="text-xxs leading-none uppercase mt-0.5">{act.hora.split(' ')[1]}</span>
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-xxs font-bold text-prisma-violet uppercase tracking-wide">{act.tipo}</span>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">{act.titulo}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{act.descripcion}</p>
                    <span className="text-xxs text-slate-400 mt-0.5">Expositor: {act.expositor} &bull; Lugar: {act.lugar} &bull; {act.fecha}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'favoritos':
        return (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 flex items-center gap-2">
                <Activity className="w-5 h-5 text-medteal-600" />
                <span>Herramientas Clínicas Favoritas</span>
              </h3>
              <Link 
                to="/app/herramientas" 
                className="text-xs font-bold text-medblue-750 dark:text-medteal-400 hover:underline"
              >
                Ver Catálogo &rarr;
              </Link>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {MOCK_HERRAMIENTAS.slice(0, 2).map((h) => (
                <div 
                  key={h.id}
                  onClick={() => navigate(h.ruta)}
                  className="p-5 bg-slate-50 hover:bg-medblue-50/50 dark:bg-slate-855 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer transition-all hover:translate-y-[-1px] flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xxs font-bold uppercase tracking-wider text-medteal-600 bg-medteal-100/80 dark:bg-medteal-950 dark:text-medteal-400 px-2 py-0.5 rounded-full">Catálogo de Herramientas</span>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-medblue-750 dark:group-hover:text-medteal-400 transition-colors" />
                    </div>
                    <h4 className="font-display font-bold text-base text-slate-850 dark:text-slate-100 mb-1 group-hover:text-medblue-750 dark:group-hover:text-medteal-400">{h.nombre}</h4>
                    <p className="text-xs text-slate-550 dark:text-slate-400 leading-normal line-clamp-2">{h.descripcion}</p>
                  </div>
                  <span className="text-xxs font-bold text-medblue-700 dark:text-medteal-400 uppercase mt-4 block">Abrir Módulo &rarr;</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'progreso':
        return (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-medblue-700 dark:text-medteal-500" />
              <span>Mi Progreso Académico</span>
            </h3>
            
            <div className="flex flex-col gap-4">
              {MOCK_CURSOS.slice(0, 1).map((curso) => (
                <div key={curso.id} className="flex flex-col gap-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-700 dark:text-slate-350 truncate max-w-[70%]">{curso.titulo}</span>
                    <span className="text-medblue-750 dark:text-medteal-400">{curso.progreso}% Completado</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-850 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-medblue-700 to-medteal-500 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${curso.progreso}%` }}
                    ></div>
                  </div>
                  <span className="text-xxs text-slate-400">Lección pendiente: Módulo 2 &bull; Líneas B y Síndrome Alvéolo-Intersticial</span>
                  <Link 
                    to="/app/academia" 
                    className="mt-2 text-xs font-bold text-medblue-750 dark:text-medteal-400 hover:underline inline-flex items-center gap-1.5 w-fit"
                  >
                    <span>Continuar aprendiendo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const getColSpanClass = (size: string) => {
    switch (size) {
      case 'full': return 'col-span-full';
      case 'lg': return 'lg:col-span-2 col-span-full';
      case 'md': return 'lg:col-span-1 col-span-full';
      default: return 'lg:col-span-1 col-span-full';
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Saludo y Buscador */}
      <div className="bg-gradient-to-br from-medblue-800 to-medblue-950 text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg relative overflow-hidden">
        <div className="absolute top-[-30px] right-[-30px] w-48 h-48 rounded-full bg-medteal-500/10 blur-2xl"></div>
        
        <div className="flex flex-col gap-2 max-w-xl">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-medteal-400" />
            <span className="text-xs uppercase tracking-wider font-bold text-medteal-400">Servicio de Medicina Alajuela</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight">
            Hola, {activeUser.nombre}
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            {activeUser.cargo || 'Médico del Servicio'}. Bienvenido a tu panel de recursos integrados. 
            Revisa los avisos del día y accede a tus herramientas académicas o clínicas.
          </p>
        </div>

        {/* Buscador global ficticio */}
        <div className="relative w-full md:w-80 flex-shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar herramientas o guías..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white/10 dark:bg-slate-900/60 text-white border border-white/10 dark:border-slate-800 rounded-xl focus:outline-none focus:border-medteal-500 focus:bg-white/15 dark:focus:bg-slate-900/90 transition-all placeholder-white/50"
          />
        </div>
      </div>

      {/* Banner Destacado PRISMA Academia */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 transition-all hover:border-prisma-violet/30 group">
        <div className="flex gap-4 items-start">
          <div className="p-3.5 bg-purple-50 dark:bg-purple-950/40 text-prisma-violet rounded-2xl border border-purple-150 dark:border-purple-900/50 shadow-sm flex-shrink-0">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xxs font-extrabold uppercase tracking-widest bg-purple-100 dark:bg-purple-950 text-prisma-violet px-2.5 py-0.5 rounded-full">Eje Principal</span>
              <span className="text-xxs text-slate-400 dark:text-slate-500 font-semibold">&bull; Formación del Servicio</span>
            </div>
            <h3 className="text-lg font-display font-extrabold text-slate-850 dark:text-slate-100 group-hover:text-prisma-violet transition-colors">
              PRISMA Academia
            </h3>
            <p className="text-xs text-slate-550 dark:text-slate-450 max-w-2xl leading-relaxed">
              Accede a los cursos de especialidad, biblioteca académica y autoevaluaciones formativas para residentes y médicos del servicio. Diseñado para potenciar el aprendizaje continuo.
            </p>
          </div>
        </div>
        <Link
          to="/app/academia"
          className="w-full md:w-auto px-5 py-3 text-xs font-extrabold bg-prisma-violet hover:bg-purple-750 text-white rounded-xl shadow-md shadow-purple-500/10 hover:shadow-lg transition-all hover:translate-y-[-1px] text-center flex items-center justify-center gap-2"
        >
          <span>Explorar Academia</span>
          <ArrowUpRight className="w-4.5 h-4.5" />
        </Link>
      </div>

      {/* Resultados de búsqueda ficticios si hay un query */}
      {searchQuery && (
        <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl flex flex-col gap-3 shadow-md">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            {isSearching ? 'Buscando...' : `Resultados de Búsqueda (${searchResults.length})`}
          </span>
          {searchResults.length === 0 && !isSearching ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 italic">No se encontraron resultados que coincidan con su búsqueda.</p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              {searchResults.map(result => (
                <div 
                  key={result.id} 
                  onClick={() => navigate(result.route)}
                  className="p-3 bg-slate-50 hover:bg-medblue-50 dark:bg-slate-850 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer flex justify-between items-center group transition-all"
                >
                  <div className="flex flex-col gap-0.5 min-w-0 flex-1 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-medblue-750 dark:group-hover:text-medteal-400 truncate">{result.title}</span>
                      <span className="text-xxs uppercase tracking-wider bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-455 px-1.5 py-0.5 rounded font-extrabold flex-shrink-0">
                        {result.type === 'tool' ? 'Herramienta' : result.type === 'course' ? 'Curso' : 'Documento'}
                      </span>
                    </div>
                    <span className="text-xxs text-slate-450 truncate max-w-xs sm:max-w-md">{result.description}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-medblue-750 dark:group-hover:text-medteal-400 flex-shrink-0" />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Grid de Widgets Dinámicos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {widgets.map((w) => (
          <div key={w.id} className={getColSpanClass(w.tamano)}>
            {renderWidget(w.tipo)}
          </div>
        ))}
      </div>

    </div>
  );
};
