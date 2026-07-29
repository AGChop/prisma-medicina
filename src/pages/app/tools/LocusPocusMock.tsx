import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowLeft, Layers, Eye, Compass, Settings, AlertTriangle } from 'lucide-react';

export const LocusPocusMock: React.FC = () => {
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
          <span className="font-bold block mb-0.5">Aviso Clínico Contextual (LOCUS POCUS)</span>
          Esta guía es un recurso de apoyo docente y clínico provisional. La toma de decisiones clínicas debe basarse siempre en protocolos institucionales oficiales y el criterio médico profesional.
        </div>
      </div>

      {/* Cabecera de la Herramienta */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-medblue-50 dark:bg-slate-850 border border-medblue-100 dark:border-slate-800 rounded-xl text-medblue-750 dark:text-medteal-400">
            <Activity className="w-8 h-8" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h2 className="font-display font-extrabold text-xl md:text-2xl text-slate-850 dark:text-slate-100">
                LOCUS POCUS
              </h2>
              <span className="text-xxs px-2.5 py-0.5 rounded-full font-bold uppercase bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                Integración Pendiente
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
              Módulo de Ultrasonografía Clínica Focalizada a Pie de Cama.
            </p>
          </div>
        </div>
      </div>

      {/* Cuerpo Prototipo / Teaser */}
      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Columna Izquierda: Información de la Integración */}
        <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl flex flex-col gap-6 shadow-xs justify-between">
          <div className="flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100">
              Integración de la Herramienta Existente
            </h3>
            <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed">
              La herramienta **LOCUS POCUS** (ya desarrollada de forma independiente) se incorporará por completo a la plataforma PRISMA Medicina en la siguiente fase de desarrollo. 
            </p>
            <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed">
              Esta unificación permitirá a los residentes y especialistas acceder a la guía de ecografía focalizada directamente desde su sesión de usuario unificada, vinculando su progreso con la sección académica e interactuando con las bases de datos de la plataforma.
            </p>

            <div className="h-px bg-slate-150 dark:bg-slate-800 my-2"></div>

            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 uppercase tracking-wider text-xxs">Características principales que se integrarán:</h4>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: 'Ventanas Ecográficas', desc: 'Guías anatómicas de obtención de ejes cardiacos y pulmonares.', icon: <Eye className="w-4 h-4 text-medblue-750" /> },
                { title: 'Mediciones de Cavidades', desc: 'Fórmulas y valores de referencia rápidos para VCI, TAPSE, MAPSE.', icon: <Layers className="w-4 h-4 text-medteal-600" /> },
                { title: 'Protocolos Dinámicos', desc: 'Guías de flujos lógicos paso a paso (BLUE, RUSH, VeXUS).', icon: <Compass className="w-4 h-4 text-prisma-violet" /> },
                { title: 'Glosario y Abreviaturas', desc: 'Diccionario terminológico de conceptos ecográficos.', icon: <Settings className="w-4 h-4 text-prisma-pink" /> }
              ].map((f, idx) => (
                <div key={idx} className="flex gap-2.5 items-start text-xs">
                  <div className="p-1 bg-slate-50 dark:bg-slate-850 rounded border border-slate-150 dark:border-slate-850">{f.icon}</div>
                  <div>
                    <span className="font-bold block text-slate-800 dark:text-slate-200">{f.title}</span>
                    <span className="text-slate-550 dark:text-slate-400">{f.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-850 mt-6 flex gap-3.5 items-start text-xxs text-slate-500 dark:text-slate-400">
            <AlertTriangle className="w-4 h-4 text-amber-550 flex-shrink-0" />
            <p>
              El uso de ultrasonografía focalizada (POCUS) a pie de cama requiere entrenamiento y supervisión docente acreditada en el Servicio de Medicina.
            </p>
          </div>
        </div>

        {/* Columna Derecha: Vista Previa Visual (Diseño Teaser) */}
        <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 flex flex-col gap-6 shadow-lg justify-between">
          <div className="flex flex-col gap-4">
            <span className="text-xxs font-bold uppercase tracking-wider text-medteal-400 bg-medteal-950/50 border border-medteal-900/30 px-2.5 py-1 rounded-full w-fit">Vista Previa Conceptual</span>
            
            {/* Simulación visual de interfaz de ultrasonido */}
            <div className="bg-slate-950 aspect-video rounded-xl border border-slate-800 relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#2e3d52_1px,transparent_1px)] [background-size:16px_16px]"></div>
              
              {/* Isotipo simulado en medio de la "pantalla de ultrasonido" */}
              <Activity className="w-12 h-12 text-slate-700 animate-pulse" />
              
              {/* Datos de pantalla de ultrasonido */}
              <div className="absolute top-2 left-2 text-[8px] font-mono text-slate-500 flex flex-col">
                <span>FREQ: 3.5 MHz</span>
                <span>DEPTH: 16 cm</span>
                <span>GEN: MED_ALAA</span>
              </div>
              <div className="absolute bottom-2 right-2 text-[8px] font-mono text-slate-500">
                <span>[MOCK ultrasound scan]</span>
              </div>
            </div>

            <h4 className="font-display font-bold text-base mt-2">Acceso Consolidado</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              En la Fase 2, esta vista albergará el módulo interactivo completo. El código original de LOCUS POCUS se migrará a esta ruta (`/app/herramientas/locus-pocus`), conservando su compatibilidad offline y estructura de datos.
            </p>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex flex-col gap-2">
            <span className="text-xxs text-slate-550 font-bold uppercase tracking-wider">Estado Técnico</span>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Ruta de destino:</span>
              <code className="text-xxs text-medteal-400 bg-slate-900 px-1.5 py-0.5 rounded">/src/pages/app/tools/locus-pocus/*</code>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Archivos listos:</span>
              <span className="text-xxs font-bold text-amber-500">Mock provisional</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
