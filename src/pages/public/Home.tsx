import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  GraduationCap,
  Megaphone,
  CalendarRange,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { Disclaimer } from '../../components/Disclaimer';

export const Home: React.FC = () => {
  const ejes = [
    {
      title: 'Herramientas Clínicas',
      description: 'Acceso ágil a guías clínicas de apoyo, calculadoras médicas, protocolos como LOCUS POCUS y guías farmacológicas interactivas.',
      icon: <Activity className="w-8 h-8 text-medblue-750 dark:text-medteal-500" />,
      color: 'border-medblue-200 bg-medblue-50/30'
    },
    {
      title: 'PRISMA Academia',
      description: 'Módulo educativo diseñado para la docencia de residentes y estudiantes. Cursos estructurados, biblioteca y cuestionarios de autoevaluación.',
      icon: <GraduationCap className="w-8 h-8 text-prisma-violet" />,
      color: 'border-purple-200 bg-purple-50/30'
    },
    {
      title: 'Información y Comunicación',
      description: 'Canal centralizado para avisos importantes y urgentes del Servicio, cronograma de sesiones clínicas, directorio interno y circulares.',
      icon: <Megaphone className="w-8 h-8 text-prisma-pink" />,
      color: 'border-pink-200 bg-pink-50/30'
    },
    {
      title: 'Gestión Administrativa',
      description: 'Herramientas para agilizar la gestión diaria del servicio: distribución de camas, roles de guardia y formularios de solicitudes internas.',
      icon: <CalendarRange className="w-8 h-8 text-medteal-600 dark:text-medteal-500" />,
      color: 'border-teal-200 bg-teal-50/30'
    }
  ];

  return (
    <div className="flex flex-col gap-16 py-12 md:py-20">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Columna Izquierda: Información */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-medblue-50 dark:bg-slate-900 border border-medblue-100 dark:border-slate-800 text-xs font-semibold text-medblue-700 dark:text-medteal-400">
              <ShieldCheck className="w-4 h-4 text-medblue-600 dark:text-medteal-500" />
              <span>Prototipo Demostrativo - Servicio de Medicina</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white">
              Conocimiento, herramientas y gestión en <span className="bg-gradient-to-r from-medblue-600 via-medteal-500 to-prisma-violet bg-clip-text text-transparent">un solo lugar</span>.
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Plataforma de Recursos Integrados del Servicio de Medicina de Alajuela.
              Apoyo académico, informativo y administrativo del Servicio de Medicina del Hospital San Rafael de Alajuela.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
              <Link
                to="/solicitar-acceso"
                className="px-8 py-3.5 text-base font-bold rounded-xl bg-medblue-700 hover:bg-medblue-800 text-white shadow-lg shadow-medblue-700/20 hover:shadow-xl transition-all hover:translate-y-[-2px] flex items-center justify-center gap-2"
              >
                <span>Solicitar Acceso</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/iniciar-sesion"
                className="px-8 py-3.5 text-base font-bold rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-medblue-700 text-slate-700 dark:text-slate-200 transition-all flex items-center justify-center"
              >
                Iniciar Sesión
              </Link>
            </div>

            <div className="w-full mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
              <Disclaimer />
            </div>
          </div>

          {/* Columna Derecha: Composición Visual */}
          <div className="lg:col-span-5 relative flex items-center justify-center p-4 min-h-[360px] sm:min-h-[440px]">

            {/* Resplandores muy sutiles */}
            <div className="absolute -top-10 -left-10 w-72 h-72 rounded-full bg-medteal-500/10 dark:bg-medteal-500/5 blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-12 -right-12 w-80 h-80 rounded-full bg-medblue-600/15 dark:bg-medblue-600/10 blur-3xl pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-prisma-amber/5 dark:bg-prisma-amber/5 blur-2xl pointer-events-none"></div>

            {/* Cuadrícula científica tenue y panel translúcido */}
            <div className="absolute inset-0 rounded-3xl border border-slate-200/80 dark:border-slate-800/50 bg-white/40 dark:bg-slate-900/20 backdrop-blur-sm pointer-events-none overflow-hidden">
              <div
                className="absolute inset-0 opacity-15 dark:opacity-20"
                style={{
                  backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                  color: 'var(--color-medblue-300)'
                }}
              />
            </div>

            {/* Composición visual central con anillos abstractos e isotipo */}
            <div className="relative flex items-center justify-center w-full h-full py-8">
              {/* Anillos finos abstractos */}
              <div className="absolute w-64 h-64 rounded-full border border-medblue-200/30 dark:border-medblue-700/20 animate-[spin_40s_linear_infinite] pointer-events-none"></div>
              <div className="absolute w-72 h-72 rounded-full border border-dashed border-medteal-300/20 dark:border-medteal-600/15 animate-[spin_60s_linear_infinite_reverse] pointer-events-none"></div>

              {/* Isotipo */}
              <div className="relative z-10 transition-transform duration-500 hover:scale-105">
                <img
                  src={`${import.meta.env.BASE_URL}brand/prisma-isotipo-optimizado.png`}
                  alt="PRISMA Medicina Isotipo"
                  className="w-40 h-40 sm:w-48 sm:h-48 object-contain drop-shadow-[0_8px_32px_rgba(11,60,93,0.15)] dark:drop-shadow-[0_8px_32px_rgba(20,184,166,0.25)] select-none pointer-events-none"
                />
              </div>

              {/* Etiquetas relacionadas */}
              {/* Top-Left */}
              <div className="absolute top-8 left-4 sm:left-8 z-20 px-3 py-1.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-900/95 shadow-md flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:translate-y-[-1px] transition-transform duration-200">
                <span className="w-2 h-2 rounded-full bg-medteal-500"></span>
                <span>Clínica</span>
              </div>

              {/* Top-Right */}
              <div className="absolute top-16 right-4 sm:right-8 z-20 px-3 py-1.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-900/95 shadow-md flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:translate-y-[-1px] transition-transform duration-200">
                <span className="w-2 h-2 rounded-full bg-prisma-violet"></span>
                <span>Academia</span>
              </div>

              {/* Bottom-Left */}
              <div className="absolute bottom-16 left-2 sm:left-6 z-20 px-3 py-1.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-900/95 shadow-md flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:translate-y-[-1px] transition-transform duration-200">
                <span className="w-2 h-2 rounded-full bg-prisma-pink"></span>
                <span>Información</span>
              </div>

              {/* Bottom-Right */}
              <div className="absolute bottom-8 right-6 sm:right-10 z-20 px-3 py-1.5 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-900/95 shadow-md flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:translate-y-[-1px] transition-transform duration-200">
                <span className="w-2 h-2 rounded-full bg-medblue-500"></span>
                <span>Gestión</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Los 4 Ejes Principales */}
      <section className="bg-white dark:bg-slate-900/40 py-16 transition-colors border-y border-slate-200 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col gap-3">
            <h2 className="text-3xl font-display font-extrabold text-slate-850 dark:text-slate-100">
              Estructura Funcional de la Plataforma
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400">
              PRISMA organiza los recursos del Servicio de Medicina en cuatro ejes estratégicos accesibles de forma unificada.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {ejes.map((eje, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border ${eje.color} hover:border-medblue-500/35 transition-all dark:border-slate-800 dark:bg-slate-900/60 shadow-sm flex flex-col sm:flex-row gap-5 items-start`}
              >
                <div className="p-3 bg-white dark:bg-slate-850 rounded-xl shadow-sm border border-slate-150 dark:border-slate-800">
                  {eje.icon}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-display font-bold text-slate-850 dark:text-slate-100">
                    {eje.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-350 leading-relaxed">
                    {eje.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beneficios / Características */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-display font-extrabold text-slate-850 dark:text-slate-100 leading-tight">
              Diseñado para responder a las necesidades reales del hospital.
            </h2>
            <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-sm md:text-base">
              La plataforma ha sido pensada desde el Servicio de Medicina para resolver el acceso fragmentado a la información clínica y docente. Ofrece un entorno seguro, modular y moderno.
            </p>

            <ul className="flex flex-col gap-3">
              {[
                'Navegación intuitiva optimizada para teléfonos móviles durante guardias.',
                'Organización modular que permite agregar nuevas calculadoras y guías.',
                'Acceso diferenciado por roles (docentes, residentes, asistentes).',
                'Espacio dedicado a la autoevaluación académica formativa.'
              ].map((bullet, idx) => (
                <li key={idx} className="flex gap-2.5 items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-medteal-600 dark:text-medteal-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-8 bg-gradient-to-br from-medblue-800 to-medblue-950 rounded-3xl text-white flex flex-col gap-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-[-50px] right-[-50px] w-48 h-48 rounded-full bg-medteal-500/10 blur-2xl"></div>
            <span className="text-xs uppercase tracking-widest font-bold text-medteal-400">Próximos Pasos</span>
            <h3 className="text-2xl font-display font-bold leading-tight">¿Eres parte del Servicio de Medicina de Alajuela?</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Solicita tu acceso llenando el formulario web. Una vez validada tu vinculación por la jefatura de servicio o el comité docente, recibirás tu correo de activación para acceder al dashboard privado y las herramientas interactivas.
            </p>
            <div className="pt-2">
              <Link
                to="/solicitar-acceso"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-medteal-500 hover:bg-medteal-600 text-slate-900 rounded-lg transition-colors"
              >
                <span>Crear Solicitud de Acceso</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
