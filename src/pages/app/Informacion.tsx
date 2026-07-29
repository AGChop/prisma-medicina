import React from 'react';
import { MOCK_AVISOS, MOCK_ACTIVIDADES } from '../../data/mockData';
import { AvisoCard } from '../../components/AvisoCard';
import { Megaphone, Calendar, Clock, MapPin, User } from 'lucide-react';
import { Disclaimer } from '../../components/Disclaimer';

export const Informacion: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      
      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Columna Izquierda: Avisos (2/3 de pantalla) */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-medblue-750" />
              <span>Tablón de Avisos Oficiales</span>
            </h3>
            <div className="flex flex-col gap-3">
              {MOCK_AVISOS.map((aviso) => (
                <AvisoCard key={aviso.id} aviso={aviso} />
              ))}
            </div>
          </div>
        </div>

        {/* Columna Derecha: Agenda / Actividades (1/3 de pantalla) */}
        <div className="flex flex-col gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-prisma-pink" />
              <span>Agenda de Actividades</span>
            </h3>

            <div className="flex flex-col gap-4">
              {MOCK_ACTIVIDADES.map((act) => (
                <div key={act.id} className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-800 rounded-xl flex flex-col gap-2.5">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-xxs font-bold text-prisma-violet bg-purple-50 dark:bg-purple-950/30 px-2 py-0.5 rounded border border-purple-150 dark:border-purple-900/40 uppercase tracking-wide">
                      {act.tipo}
                    </span>
                    <span className="text-xxs text-slate-400 font-semibold">{act.fecha}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-855 dark:text-slate-100">{act.titulo}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{act.descripcion}</p>
                  
                  <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xxs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {act.hora}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      Expositor: {act.expositor}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      Lugar: {act.lugar}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      <Disclaimer />
    </div>
  );
};
