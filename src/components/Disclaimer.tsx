import React from 'react';
import { AlertCircle } from 'lucide-react';

export const Disclaimer: React.FC = () => {
  return (
    <div className="flex items-start gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400">
      <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-500 dark:text-slate-400" />
      <p>
        Contenido exclusivamente informativo y académico. No sustituye las fuentes
        clínicas oficiales ni el criterio profesional. No ingrese información
        identificable de pacientes.
      </p>
    </div>
  );
};