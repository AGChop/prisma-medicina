import React from 'react';
import { Disclaimer } from '../../components/Disclaimer';
import { ShieldAlert, BookOpen, User, HelpCircle } from 'lucide-react';

export const AcercaDe: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-20 flex flex-col gap-10">
      <div className="flex flex-col gap-4 text-center">
        <h1 className="text-4xl font-display font-extrabold tracking-tight">
          Acerca de PRISMA Medicina
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-350">
          Descubre el origen, objetivos y pilares de la plataforma de recursos del servicio.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col gap-6 shadow-sm">
        <h2 className="text-2xl font-display font-bold text-medblue-750 dark:text-slate-100">
          ¿Qué es PRISMA?
        </h2>
        <p className="text-slate-700 dark:text-slate-300 text-sm md:text-base leading-relaxed">
          <strong>PRISMA</strong> responde a las siglas de: <br />
          <span className="text-medblue-750 dark:text-medteal-400 font-bold block text-base mt-2">
            Plataforma de Recursos Integrados del Servicio de Medicina de Alajuela
          </span>
        </p>
        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
          Nace en el año 2026 como una iniciativa del cuerpo docente y médico residente del Hospital San Rafael de Alajuela, al identificar la necesidad de agrupar en un solo portal accesible las guías clínicas locales, los cronogramas de docencia, las herramientas de cálculo rápido de uso frecuente y los mecanismos de comunicación interna.
        </p>
      </div>

      {/* Los Tres Valores Clave */}
      <div className="grid sm:grid-cols-3 gap-6">
        {[
          {
            title: 'Confianza',
            description: 'Recursos revisados y aprobados por la jefatura y especialistas del Servicio.',
            icon: <BookOpen className="w-6 h-6 text-medblue-700" />
          },
          {
            title: 'Innovación',
            description: 'Interfaz adaptada a móviles para facilitar el uso a pie de cama durante guardias.',
            icon: <ShieldAlert className="w-6 h-6 text-medteal-600" />
          },
          {
            title: 'Organización',
            description: 'Toda la docencia, los roles y la información oficial en un único repositorio.',
            icon: <User className="w-6 h-6 text-prisma-violet" />
          }
        ].map((item, idx) => (
          <div key={idx} className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col gap-3 shadow-xs">
            <div className="p-2 bg-slate-50 dark:bg-slate-850 rounded-lg w-fit">
              {item.icon}
            </div>
            <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-base">
              {item.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col gap-6 shadow-sm">
        <h2 className="text-xl font-display font-bold text-slate-850 dark:text-slate-100 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-medblue-700" />
          <span>Preguntas Frecuentes</span>
        </h2>
        
        <div className="flex flex-col gap-5 divide-y divide-slate-100 dark:divide-slate-850">
          <div className="pt-0 flex flex-col gap-2">
            <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">¿La plataforma almacena expedientes de pacientes?</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              No. PRISMA Medicina no almacena, procesa ni recopila ningún tipo de información identificable de pacientes ni historial médico. Es una herramienta estrictamente informativa, administrativa y académica para el personal de salud.
            </p>
          </div>
          <div className="pt-4 flex flex-col gap-2">
            <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">¿Quiénes pueden solicitar acceso a la plataforma?</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Está restringida a médicos especialistas asistentes, médicos residentes del posgrado de medicina interna y especialidades afines, médicos generales asignados al Servicio de Medicina del Hospital San Rafael de Alajuela, internos universitarios y personal administrativo debidamente autorizado.
            </p>
          </div>
        </div>
      </div>

      <Disclaimer />
    </div>
  );
};
