import React, { useState, Suspense } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Activity, 
  GraduationCap, 
  Megaphone, 
  CalendarRange, 
  FileText, 
  User, 
  ShieldAlert, 
  Menu, 
  X, 
  LogOut,
  AlertCircle
} from 'lucide-react';
import { useRole } from '../context/RoleContext';
import { ThemeToggle } from '../components/ThemeToggle';
import { RoleSelector } from '../components/RoleSelector';
import { MOCK_USERS } from '../data/mockData';
import { checkPermission } from '../types';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { PageLoading } from '../components/PageLoading';
import { useTheme } from '../context/ThemeContext';

export const AppLayout: React.FC = () => {
  const { rol } = useRole();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const { theme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  // Mapear rol activo a un usuario mockeado
  const getActiveUser = () => {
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

  const activeUser = getActiveUser();

  const handleLogout = () => {
    // Simular logout y volver a la página de inicio
    navigate('/');
  };

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.startsWith('/admin')) return 'Panel Administrativo';
    if (path === '/app') return 'Inicio de Plataforma';
    if (path.includes('/herramientas/locus-pocus')) return 'LOCUS POCUS (Prototipo)';
    if (path.includes('/herramientas/farmaguide')) return 'FarmaGuide (Prototipo)';
    if (path.includes('/herramientas')) return 'Herramientas Clínicas';
    if (path.includes('/academia')) return 'PRISMA Academia';
    if (path.includes('/informacion')) return 'Información del Servicio';
    if (path.includes('/gestion')) return 'Gestión Administrativa';
    if (path.includes('/documentos')) return 'Biblioteca de Documentos';
    if (path.includes('/perfil')) return 'Mi Perfil';
    return 'PRISMA';
  };

  const navItems = [
    { to: '/app', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { to: '/app/herramientas', label: 'Herramientas Clínicas', icon: <Activity className="w-5 h-5" /> },
    { to: '/app/academia', label: 'PRISMA Academia', icon: <GraduationCap className="w-5 h-5" /> },
    { to: '/app/informacion', label: 'Información del Servicio', icon: <Megaphone className="w-5 h-5" /> },
    { to: '/app/gestion', label: 'Gestión Administrativa', icon: <CalendarRange className="w-5 h-5" /> },
    { to: '/app/documentos', label: 'Documentos', icon: <FileText className="w-5 h-5" /> },
    { to: '/app/perfil', label: 'Mi Perfil', icon: <User className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300">
      
      {/* Sidebar para desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 flex-shrink-0">
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/40">
          <img 
            src={theme === 'dark' ? '/brand/prisma-isotipo-claro.png' : '/brand/prisma-isotipo-optimizado.png'} 
            alt="PRISMA Medicina" 
            className="w-9 h-9 object-contain"
          />
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-slate-800 dark:text-white text-base tracking-tight leading-none">PRISMA</span>
            <span className="text-xxs uppercase tracking-widest text-slate-500 font-semibold mt-0.5">Medicina</span>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-grow py-6 px-4 flex flex-col gap-1.5 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/app'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-medblue-700 text-white shadow-md shadow-medblue-700/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}

          {/* Ruta administrativa (solo visible con permiso view_administration) */}
          {checkPermission(rol, 'view_administration') && (
            <>
              <div className="h-px bg-slate-200 dark:bg-slate-800 my-4"></div>
              <span className="text-xxs uppercase tracking-wider font-semibold text-slate-500 px-4 mb-1">
                Administración
              </span>
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-prisma-violet text-white shadow-md'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                  }`
                }
              >
                <ShieldAlert className="w-5 h-5" />
                <span>Panel Admin</span>
              </NavLink>
            </>
          )}
        </nav>

        {/* Footer Sidebar */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-850 flex flex-col gap-2.5 bg-slate-50/50 dark:bg-slate-950/30">
          <div className="flex items-center gap-3 px-2">
            {activeUser.avatarUrl ? (
              <img 
                src={activeUser.avatarUrl} 
                alt={activeUser.nombre} 
                className="w-9 h-9 rounded-full object-cover border border-slate-350 dark:border-slate-700" 
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center border border-slate-350 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold uppercase text-sm">
                {activeUser.nombre.charAt(0)}
              </div>
            )}
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{activeUser.nombre}</span>
              <span className="text-xxs text-slate-500 truncate">{rol}</span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-2 px-3 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-red-650 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-slate-850 rounded-lg transition-colors border border-transparent hover:border-red-200 dark:hover:border-red-950/50"
          >
            <LogOut className="w-4 h-4" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Drawer móvil (Sidebar responsivo) */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-slate-950/60 backdrop-blur-sm">
          <div className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-850 flex flex-col h-full text-slate-700 dark:text-slate-300 relative animate-slide-in">
            {/* Botón cerrar */}
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-550 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Logo */}
            <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-200 dark:border-slate-850">
              <img 
                src={theme === 'dark' ? '/brand/prisma-isotipo-claro.png' : '/brand/prisma-isotipo-optimizado.png'} 
                alt="PRISMA Medicina" 
                className="w-8 h-8 object-contain"
              />
              <span className="font-display font-extrabold text-slate-850 dark:text-white text-base">PRISMA</span>
            </div>

            {/* Navigation inside Drawer */}
            <nav className="flex-grow py-6 px-4 flex flex-col gap-1.5 overflow-y-auto">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/app'}
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-medblue-700 text-white shadow-md'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                    }`
                  }
                >
                  {item.icon}
                  <span>{item.label}</span>
                </NavLink>
              ))}

              {checkPermission(rol, 'view_administration') && (
                <>
                  <div className="h-px bg-slate-200 dark:bg-slate-800 my-4"></div>
                  <NavLink
                    to="/admin"
                    onClick={() => setIsSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-prisma-violet text-white shadow-md'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                      }`
                    }
                  >
                    <ShieldAlert className="w-5 h-5" />
                    <span>Panel Admin</span>
                  </NavLink>
                </>
              )}
            </nav>

            {/* Footer inside Drawer */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-850 flex flex-col gap-2.5">
              <div className="flex items-center gap-3 px-2">
                {activeUser.avatarUrl ? (
                  <img src={activeUser.avatarUrl} alt={activeUser.nombre} className="w-9 h-9 rounded-full object-cover border border-slate-350 dark:border-slate-700" />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 font-bold uppercase text-sm">
                    {activeUser.nombre.charAt(0)}
                  </div>
                )}
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{activeUser.nombre}</span>
                  <span className="text-xxs text-slate-550">{rol}</span>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 w-full py-2 px-3 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-red-650 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-slate-850 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Cerrar Sesión</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main container */}
      <div className="flex-grow flex flex-col min-w-0">
        
        {/* Topbar */}
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-30 transition-colors">
          <div className="flex items-center gap-4">
            {/* Hamburger mobile menu button */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              aria-label="Abrir menú"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <h1 className="text-lg md:text-xl font-display font-bold text-slate-850 dark:text-slate-100 truncate">
              {getPageTitle()}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Selector de rol para la demo */}
            <RoleSelector />

            <ThemeToggle />
            
            {/* Avatar discreto en desktop */}
            <div className="hidden sm:flex items-center gap-2.5">
              {activeUser.avatarUrl ? (
                <img 
                  src={activeUser.avatarUrl} 
                  alt={activeUser.nombre} 
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-medblue-500/20" 
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center font-bold uppercase text-xs">
                  {activeUser.nombre.charAt(0)}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto flex flex-col gap-6">
            {/* Mostrar banner de advertencia si el usuario tiene rol Invitado o Pendiente */}
            {activeUser.estado === 'Pendiente' && (
              <div className="p-4 bg-amber-500/10 border border-amber-500/25 rounded-xl text-amber-800 dark:text-amber-300 text-sm flex gap-3 items-start shadow-sm">
                <ShieldAlert className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-semibold block mb-0.5">Cuenta en Espera de Aprobación</span>
                  Tu solicitud de acceso está siendo evaluada por la jefatura del servicio. Las funciones del dashboard están limitadas a una demostración provisional.
                </div>
              </div>
            )}
            
            <ErrorBoundary>
              <Suspense fallback={<PageLoading />}>
                <Outlet />
              </Suspense>
            </ErrorBoundary>

            {/* Footer con Aviso de Uso Clínico */}
            <footer className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xxs text-slate-400 dark:text-slate-500">
              <div className="flex gap-4">
                <button 
                  onClick={() => setIsDisclaimerOpen(true)}
                  className="hover:text-medblue-700 dark:hover:text-medteal-400 font-semibold cursor-pointer"
                >
                  Aviso de uso clínico
                </button>
              </div>
              <span>&copy; {new Date().getFullYear()} PRISMA Medicina. Todos los derechos reservados.</span>
            </footer>
          </div>
        </main>
      </div>

      {/* Modal Aviso de Uso Clínico */}
      {isDisclaimerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-xl relative animate-in fade-in zoom-in duration-200" role="dialog" aria-modal="true">
            <button
              onClick={() => setIsDisclaimerOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-550 dark:text-slate-455 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Cerrar"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex gap-3.5 items-start">
              <div className="p-2 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 rounded-lg">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display font-extrabold text-lg text-slate-850 dark:text-slate-100">
                  Aviso de Uso Clínico Obligatorio
                </h3>
                <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed">
                  PRISMA Medicina es una plataforma independiente de apoyo académico, informativo y administrativo del Servicio de Medicina del Hospital San Rafael de Alajuela.
                </p>
                <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed font-semibold">
                  No sustituye los sistemas institucionales, las fuentes clínicas oficiales ni el criterio o protocolos médicos oficiales de la CCSS.
                </p>
                <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed text-red-650 dark:text-red-400 font-bold">
                  Queda estrictamente prohibido utilizar esta plataforma para almacenar o procesar información de salud identificable de pacientes.
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setIsDisclaimerOpen(false)}
                className="px-5 py-2.5 bg-medblue-700 hover:bg-medblue-850 dark:bg-medteal-600 dark:hover:bg-medteal-700 text-white dark:text-slate-950 text-xs font-bold rounded-lg transition-colors shadow-sm focus-visible:outline-none cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
