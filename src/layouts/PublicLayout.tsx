import React, { useState, Suspense } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, AlertCircle } from 'lucide-react';
import { ThemeToggle } from '../components/ThemeToggle';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { PageLoading } from '../components/PageLoading';
import { useTheme } from '../context/ThemeContext';

export const PublicLayout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const { theme } = useTheme();

  const navLinks = [
    { to: '/', label: 'Inicio' },
    { to: '/herramientas', label: 'Herramientas' },
    { to: '/acerca-de', label: 'Acerca de' }
  ];

  return (
    <div className="min-height-screen flex flex-col bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <img
                src={`${import.meta.env.BASE_URL}brand/${theme === 'dark' ? 'prisma-logo-horizontal-oscuro.png' : 'prisma-logo-horizontal-claro.png'}`}
                alt="PRISMA Medicina"
                className="h-9 md:h-12 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors hover:text-medblue-600 dark:hover:text-medteal-400 ${isActive
                      ? 'text-medblue-700 dark:text-medteal-400 font-semibold'
                      : 'text-slate-600 dark:text-slate-300'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <ThemeToggle />
              <Link
                to="/iniciar-sesion"
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-medblue-600 dark:hover:text-medteal-400 transition-colors"
              >
                Iniciar Sesión
              </Link>
              <Link
                to="/solicitar-acceso"
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-medblue-700 hover:bg-medblue-800 text-white shadow-md shadow-medblue-700/20 transition-all hover:translate-y-[-1px]"
              >
                Solicitar Acceso
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <div className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors py-4 px-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className="text-base font-semibold text-slate-600 dark:text-slate-300 hover:text-medblue-600 dark:hover:text-medteal-400 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="h-px bg-slate-200 dark:bg-slate-800 my-1"></div>
            <Link
              to="/iniciar-sesion"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-semibold text-slate-600 dark:text-slate-300 hover:text-medblue-600 dark:hover:text-medteal-400 transition-colors"
            >
              Iniciar Sesión
            </Link>
            <Link
              to="/solicitar-acceso"
              onClick={() => setIsMenuOpen(false)}
              className="w-full text-center px-4 py-2.5 text-base font-semibold rounded-lg bg-medblue-700 hover:bg-medblue-800 text-white shadow-md transition-colors"
            >
              Solicitar Acceso
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <ErrorBoundary>
          <Suspense fallback={<PageLoading />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <div className="flex items-center gap-2">
              <img
                src={`${import.meta.env.BASE_URL}brand/${theme === 'dark' ? 'prisma-isotipo-claro.png' : 'prisma-isotipo-optimizado.png'}`}
                alt="PRISMA Medicina"
                className="h-7 w-auto object-contain"
              />
              <span className="font-display font-bold text-base text-slate-800 dark:text-slate-100">
                PRISMA Medicina
              </span>
            </div>
            <nav className="flex flex-wrap justify-center gap-6 text-sm">
              <Link to="/privacidad" className="text-slate-500 hover:text-medblue-600 dark:text-slate-400 dark:hover:text-medteal-400">
                Aviso de Privacidad
              </Link>
              <Link to="/terminos" className="text-slate-500 hover:text-medblue-600 dark:text-slate-400 dark:hover:text-medteal-400">
                Términos de Uso
              </Link>
              <button
                onClick={() => setIsDisclaimerOpen(true)}
                className="text-slate-500 hover:text-medblue-600 dark:text-slate-400 dark:hover:text-medteal-400 cursor-pointer text-sm font-medium"
              >
                Aviso de uso clínico
              </button>
            </nav>
          </div>
          <div className="h-px bg-slate-200 dark:bg-slate-800 mb-6"></div>
          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xl">
              Hospital San Rafael de Alajuela. Plataforma educativa y de apoyo a la gestión del Servicio de Medicina.
              No es un expediente clínico oficial de la CCSS.
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              &copy; {new Date().getFullYear()} PRISMA Medicina. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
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
