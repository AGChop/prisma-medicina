import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_HERRAMIENTAS } from '../../data/mockData';
import { CATEGORIES_CONFIG } from '../../data/registry';
import { Activity, Pill, Calculator, Waves, Wind, ShieldCheck, ArrowLeft, Lock } from 'lucide-react';

export const HerramientasPorCategoria: React.FC = () => {
  const { categoryPath } = useParams<{ categoryPath: string }>();

  // Buscar la categoría por su path en el registro central
  const categoria = CATEGORIES_CONFIG.find((c) => c.path === categoryPath);

  if (!categoria) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[50vh] text-center gap-6">
        <div className="p-4 bg-red-50 dark:bg-red-950/30 text-red-650 dark:text-red-400 rounded-2xl border border-red-100 dark:border-red-900">
          <Activity className="w-12 h-12 animate-pulse" />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-display font-extrabold text-slate-800 dark:text-slate-100">
            Categoría no encontrada
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md">
            La categoría solicitada no existe o no se encuentra disponible en nuestro registro de herramientas clínicas.
          </p>
        </div>
        <Link
          to="/herramientas"
          className="flex items-center gap-2 px-5 py-2.5 bg-medblue-700 hover:bg-medblue-850 dark:bg-medteal-600 dark:hover:bg-medteal-700 text-white dark:text-slate-950 text-xs font-bold rounded-lg transition-all shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a Herramientas Clínicas
        </Link>
      </div>
    );
  }

  // Filtrar herramientas públicas pertenecientes a esta categoría
  const herramientas = MOCK_HERRAMIENTAS.filter(
    (h) => h.categoryId === categoria.id && h.status !== 'hidden'
  );

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity':
        return <Activity className="w-6 h-6 text-medblue-755" />;
      case 'Pills':
        return <Pill className="w-6 h-6 text-medteal-600" />;
      case 'Calculator':
        return <Calculator className="w-6 h-6 text-prisma-violet" />;
      case 'Waves':
        return <Waves className="w-6 h-6 text-medblue-500" />;
      case 'Wind':
        return <Wind className="w-6 h-6 text-sky-500" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-prisma-emerald" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 flex flex-col gap-10">
      
      {/* Breadcrumbs y Volver */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider" aria-label="Breadcrumb">
          <Link to="/herramientas" className="hover:text-medblue-750 dark:hover:text-medteal-400 transition-colors">
            Herramientas clínicas
          </Link>
          <span className="select-none font-normal">&gt;</span>
          <span className="text-slate-700 dark:text-slate-300 font-bold">
            {categoria.nombre}
          </span>
        </nav>
        
        <Link
          to="/herramientas"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-medblue-750 dark:text-medteal-400 hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Volver al Catálogo
        </Link>
      </div>

      {/* Título de Categoría */}
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight">
          {categoria.nombre}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
          {categoria.descripcion}
        </p>
      </div>

      {/* Grid de Herramientas de la Categoría */}
      {herramientas.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center gap-4">
          <p className="text-sm text-slate-550 dark:text-slate-400 italic">
            No hay herramientas disponibles todavía en esta categoría.
          </p>
          <Link
            to="/herramientas"
            className="px-4 py-2 text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
          >
            Ver otras categorías
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {herramientas.map((h) => {
            const isSoon = h.status === 'soon';
            
            return (
              <div
                key={h.id}
                aria-disabled={isSoon ? 'true' : undefined}
                className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-sm transition-all relative overflow-hidden ${
                  isSoon ? 'opacity-60 cursor-not-allowed select-none' : 'hover:shadow-md hover:border-medblue-500/20'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                      {getIcon(h.icono)}
                    </div>

                    {isSoon ? (
                      <span className="text-xxs px-2.5 py-1 rounded-full font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-5-00 dark:text-slate-400">
                        Próximamente
                      </span>
                    ) : (
                      <span className="text-xxs px-2.5 py-1 rounded-full font-bold uppercase bg-medteal-100 dark:bg-medteal-950 text-medteal-800 dark:text-medteal-300">
                        Demostración
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide block mb-1">
                      {categoria.nombre}
                    </span>
                    <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-2">
                      {h.nombre}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {h.descripcion}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5" />
                    Requiere Acceso
                  </span>
                  
                  {!isSoon ? (
                    <Link
                      to="/iniciar-sesion"
                      className="text-xs font-bold text-medblue-700 dark:text-cyan-400 hover:text-medblue-800 dark:hover:text-cyan-300 transition-colors focus:outline-none focus-visible:underline active:opacity-80 cursor-pointer"
                    >
                      Acceder &rarr;
                    </Link>
                  ) : (
                    <span className="text-xs font-bold text-slate-400 select-none">
                      No disponible
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
