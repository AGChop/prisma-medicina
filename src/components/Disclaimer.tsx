import React from 'react';
import { AlertCircle } from 'lucide-react';

export const Disclaimer: React.FC = () => {
  return (
    <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-lg p-4 flex gap-3 text-amber-800 dark:text-amber-300 text-sm leading-relaxed shadow-sm">
      <AlertCircle className="w-5 h-5 flex-shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
      <div>
        <p className="font-semibold mb-1">Aviso de Uso Clínico Obligatorio</p>
        <p>
          PRISMA Medicina es una plataforma independiente de apoyo académico, informativo y administrativo. 
          No sustituye los sistemas institucionales, las fuentes clínicas oficiales ni el criterio profesional. 
          <strong> No debe utilizarse para almacenar información identificable de pacientes.</strong>
        </p>
      </div>
    </div>
  );
};
