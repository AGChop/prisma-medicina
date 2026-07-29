import React from 'react';
import { AlertCircle, Info, AlertTriangle, Calendar, User } from 'lucide-react';
import type { Aviso } from '../types';

interface AvisoCardProps {
  aviso: Aviso;
}

export const AvisoCard: React.FC<AvisoCardProps> = ({ aviso }) => {
  const getPriorityStyles = (prioridad: Aviso['prioridad']) => {
    switch (prioridad) {
      case 'Urgente':
        return {
          bg: 'bg-red-50 dark:bg-red-950/20',
          border: 'border-red-200 dark:border-red-900/50',
          text: 'text-red-800 dark:text-red-300',
          badge: 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300',
          icon: <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
        };
      case 'Importante':
        return {
          bg: 'bg-amber-50 dark:bg-amber-950/20',
          border: 'border-amber-200 dark:border-amber-900/50',
          text: 'text-amber-800 dark:text-amber-300',
          badge: 'bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300',
          icon: <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
        };
      default:
        return {
          bg: 'bg-blue-50 dark:bg-blue-950/20',
          border: 'border-blue-200 dark:border-blue-900/50',
          text: 'text-blue-800 dark:text-blue-300',
          badge: 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300',
          icon: <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        };
    }
  };

  const styles = getPriorityStyles(aviso.prioridad);

  return (
    <div className={`p-5 rounded-xl border ${styles.bg} ${styles.border} flex flex-col md:flex-row gap-4 shadow-sm`}>
      <div className="flex-shrink-0 mt-0.5">{styles.icon}</div>
      <div className="flex-grow">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h4 className="font-semibold text-slate-800 dark:text-slate-100 text-base">
            {aviso.titulo}
          </h4>
          <span className={`text-xs px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${styles.badge}`}>
            {aviso.prioridad}
          </span>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-3 leading-relaxed">
          {aviso.contenido}
        </p>
        <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {aviso.fechaPublicacion}
          </span>
          <span className="flex items-center gap-1">
            <User className="w-3.5 h-3.5" />
            {aviso.autor}
          </span>
        </div>
      </div>
    </div>
  );
};
