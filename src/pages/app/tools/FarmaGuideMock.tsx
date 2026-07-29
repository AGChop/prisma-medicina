import React from 'react';
import { Link } from 'react-router-dom';
import { Pill, ArrowLeft, ShieldAlert, Sparkles, FileSpreadsheet, Scale, HeartHandshake, AlertTriangle } from 'lucide-react';

export const FarmaGuideMock: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      
      {/* Botón Volver */}
      <Link 
        to="/app/herramientas" 
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-medblue-750 dark:hover:text-medteal-400 w-fit transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Volver a Herramientas</span>
      </Link>

      {/* Aviso Clínico Contextual */}
      <div className="bg-amber-500/10 border border-amber-500/25 p-4 rounded-xl flex gap-3 text-amber-800 dark:text-amber-300 text-xs">
        <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block mb-0.5">Aviso Clínico Contextual (FarmaGuide)</span>
          Esta guía es un recurso de apoyo docente y clínico provisional. La dosificación y dilución de medicamentos debe ser verificada a través de las circulares oficiales vigentes y el protocolo del hospital.
        </div>
      </div>

      {/* Cabecera de la Herramienta */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-medteal-50 dark:bg-slate-850 border border-medteal-100 dark:border-slate-800 rounded-xl text-medteal-600">
            <Pill className="w-8 h-8" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h2 className="font-display font-extrabold text-xl md:text-2xl text-slate-850 dark:text-slate-100">
                FarmaGuide
              </h2>
              <span className="text-xxs px-2.5 py-0.5 rounded-full font-bold uppercase bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                Planificado / Provisional
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-450">
              Guía de Dosificación, Ajuste Renal y Dilución de Fármacos en Medicina Interna.
            </p>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Información Técnica del Modulo */}
        <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl flex flex-col gap-6 shadow-xs justify-between">
          <div className="flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100">
              Desarrollo de FarmaGuide
            </h3>
            
            <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed">
              **FarmaGuide** es una herramienta concebida para simplificar la consulta de dosis, diluciones y ajustes de medicamentos en la práctica clínica diaria del Servicio de Medicina. 
            </p>

            <div className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-600 dark:text-slate-400 flex gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block text-slate-805 dark:text-slate-200 mb-0.5">Seguridad de la Información Farmacológica</span>
                En cumplimiento con las políticas de seguridad de PRISMA Medicina, **no se ha introducido información farmacológica inventada o no verificada** en este prototipo. Las tablas y dosis de medicamentos reales se cargarán en las siguientes fases únicamente bajo la supervisión directa del comité docente y especialistas de farmacia clínica hospitalaria.
              </div>
            </div>

            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 uppercase tracking-wider text-xxs mt-2">Estructura de la Ficha Farmacológica Prevista:</h4>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: 'Dosis Habituales e Indicaciones', desc: 'Dosis estándar y rangos terapéuticos recomendados.', icon: <Sparkles className="w-4 h-4 text-medteal-600" /> },
                { title: 'Ajuste Renal y Hepático', desc: 'Guías de dosificación basadas en el aclaramiento de creatinina.', icon: <Scale className="w-4 h-4 text-medblue-750" /> },
                { title: 'Protocolos de Dilución', desc: 'Solventes, tiempos de infusión y concentraciones máximas.', icon: <FileSpreadsheet className="w-4 h-4 text-prisma-violet" /> },
                { title: 'Interacciones y Alertas', desc: 'Compatibilidades en Y de vías y alertas de seguridad importantes.', icon: <HeartHandshake className="w-4 h-4 text-prisma-pink" /> }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-2.5 items-start text-xs">
                  <div className="p-1 bg-slate-50 dark:bg-slate-850 rounded border border-slate-150 dark:border-slate-800">{item.icon}</div>
                  <div>
                    <span className="font-bold block text-slate-800 dark:text-slate-200">{item.title}</span>
                    <span className="text-slate-550 dark:text-slate-400">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-850 mt-6 flex gap-3.5 items-start text-xxs text-slate-500 dark:text-slate-400">
            <AlertTriangle className="w-4 h-4 text-amber-550 flex-shrink-0" />
            <p>
              Queda bajo la responsabilidad del prescriptor la validación de cualquier dosis y ajuste según la tasa de filtración glomerular calculada.
            </p>
          </div>
        </div>

        {/* Columna Derecha: Tarjeta de Estado de Información */}
        <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 flex flex-col gap-6 shadow-lg justify-between">
          <div className="flex flex-col gap-4">
            <span className="text-xxs font-bold uppercase tracking-wider text-medteal-400 bg-medteal-950/50 border border-medteal-900/30 px-2.5 py-1 rounded-full w-fit">Información de Desarrollo</span>
            
            <h4 className="font-display font-bold text-base">Próxima Recopilación de Datos</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              El motor de base de datos de FarmaGuide se conectará en la Fase 2 (Supabase). Se habilitará un panel administrativo para que los coordinadores y editores médicos puedan cargar y revisar las fichas farmacológicas de manera colaborativa, registrando la fecha de revisión y firma digital de quien valida cada fármaco.
            </p>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex flex-col gap-2">
            <span className="text-xxs text-slate-550 font-bold uppercase tracking-wider">Plan de Validación</span>
            <div className="flex flex-col gap-1 text-xs">
              <span className="text-slate-400">&bull; Fase 1: Prototipo UI</span>
              <span className="text-slate-400">&bull; Fase 2: Conexión DB Supabase</span>
              <span className="text-slate-400">&bull; Fase 3: Validación por Farmacia</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
