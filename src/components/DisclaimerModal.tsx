import React from 'react';
import { X, AlertCircle } from 'lucide-react';

interface DisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DisclaimerModal: React.FC<DisclaimerModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-xl relative animate-in fade-in zoom-in duration-200" role="dialog" aria-modal="true">
        <button
          onClick={onClose}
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
            onClick={onClose}
            className="px-5 py-2.5 bg-medblue-700 hover:bg-medblue-850 dark:bg-medteal-600 dark:hover:bg-medteal-700 text-white dark:text-slate-950 text-xs font-bold rounded-lg transition-colors shadow-sm focus-visible:outline-none cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
