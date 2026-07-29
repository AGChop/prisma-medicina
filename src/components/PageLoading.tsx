import React from 'react';

export const PageLoading: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-[400px] w-full">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-slate-200 dark:border-slate-800 border-t-medblue-700 dark:border-t-medteal-500 rounded-full animate-spin"></div>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Cargando módulo de PRISMA...</span>
      </div>
    </div>
  );
};

export default PageLoading;
