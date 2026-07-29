import React from 'react';
import { 
  Bed, 
  Users, 
  Building2 
} from 'lucide-react';
import { Disclaimer } from '../../components/Disclaimer';

export const Gestion: React.FC = () => {
  // Datos ficticios demostrativos
  const camasData = [
    { area: 'Medicina A (Varones)', total: 24, ocupadas: 22, libres: 2 },
    { area: 'Medicina B (Mujeres)', total: 24, ocupadas: 19, libres: 5 },
    { area: 'Cuidados Intermedios', total: 6, ocupadas: 5, libres: 1 },
    { area: 'Aislamiento EPC', total: 4, ocupadas: 3, libres: 1 }
  ];

  const personalTurno = [
    { funcion: 'Jefe del Servicio', nombre: 'Dr. Carlos Mendoza', contacto: 'Ext. 4101' },
    { funcion: 'Coordinador Residencia', nombre: 'Dr. Jorge Esquivel', contacto: 'Ext. 4102' },
    { funcion: 'Residente Guardia R3', nombre: 'Dra. Ana Rodríguez', contacto: 'Beeper 104' },
    { funcion: 'Residente Guardia R1', nombre: 'Dr. Luis Diego Brenes', contacto: 'Beeper 205' }
  ];

  return (
    <div className="flex flex-col gap-6">
      
      {/* Alerta de Simulación */}
      <div className="p-4 bg-medblue-500/10 border border-medblue-500/25 rounded-xl text-medblue-800 dark:text-medteal-400 text-xs flex gap-2.5 items-center">
        <Building2 className="w-4 h-4" />
        <span>Las siguientes herramientas administrativas son **simulaciones estáticas** del prototipo. No recopilan datos reales de pacientes.</span>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Columna Izquierda: Distribución de Camas (2/3 de pantalla) */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 flex items-center gap-2">
              <Bed className="w-5 h-5 text-medblue-750" />
              <span>Distribución de Camas (Censo Rápido)</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              {camasData.map((c, idx) => {
                const pctOcupacion = Math.round((c.ocupadas / c.total) * 100);
                return (
                  <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-855 rounded-xl flex flex-col gap-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-slate-805 dark:text-slate-200">{c.area}</span>
                      <span className="text-xxs px-2 py-0.5 rounded-full font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {c.ocupadas}/{c.total} Camas
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>Libres: <strong>{c.libres}</strong></span>
                      <span>Ocupación: {pctOcupacion}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${pctOcupacion > 85 ? 'bg-red-500' : 'bg-medblue-700'}`} 
                        style={{ width: `${pctOcupacion}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Columna Derecha: Roles y Personal (1/3 de pantalla) */}
        <div className="flex flex-col gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 flex items-center gap-2">
              <Users className="w-5 h-5 text-medteal-600" />
              <span>Médicos en Funciones Hoy</span>
            </h3>

            <div className="flex flex-col gap-3">
              {personalTurno.map((p, idx) => (
                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-800 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider">{p.funcion}</span>
                    <span className="font-bold text-slate-800 dark:text-slate-100">{p.nombre}</span>
                  </div>
                  <span className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded font-semibold text-slate-600 dark:text-slate-300">
                    {p.contacto}
                  </span>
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
