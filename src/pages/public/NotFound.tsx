import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import { Disclaimer } from '../../components/Disclaimer';

export const NotFound: React.FC = () => {
  return (
    <div className="max-w-md mx-auto px-4 py-16 md:py-24 text-center flex flex-col items-center gap-8">
      
      <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400">
        <ShieldAlert className="w-10 h-10" />
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-display font-extrabold tracking-tight">
          Página No Encontrada
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-405 leading-relaxed max-w-xs mx-auto">
          La ruta que intenta consultar no existe o ha sido movida temporalmente.
        </p>
      </div>

      <div className="flex gap-4">
        <Link
          to="/"
          className="px-5 py-2.5 text-xs font-bold bg-medblue-700 hover:bg-medblue-800 text-white rounded-lg transition-all shadow-md flex items-center gap-1"
        >
          <span>Ir al Portal Público</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <Disclaimer />
    </div>
  );
};
