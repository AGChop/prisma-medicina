import React, { useState, useEffect } from 'react';
import { MOCK_HERRAMIENTAS } from '../../../data/mockData';
import { CATEGORIES_CONFIG } from '../../../data/registry';
import { searchService } from '../../../services/SearchService';
import { Activity, Pill, Calculator, Waves, Wind, ShieldCheck, Search, Star, ArrowRight, X, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ToolsList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoriaFiltrada, setCategoriaFiltrada] = useState<'todos' | 'favoritas' | string>('todos');
  const [herramientasFiltradas, setHerramientasFiltradas] = useState<typeof MOCK_HERRAMIENTAS>([]);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const navigate = useNavigate();

  // Filtrar categorías clínicas
  const categoriasClinicas = CATEGORIES_CONFIG.filter(
    (c) => c.slug === 'clinica' && c.id !== 'cat-clinica'
  );

  useEffect(() => {
    const filterAndSearch = async () => {
      // 1. Empezamos con todas las herramientas excluyendo las ocultas
      let results = MOCK_HERRAMIENTAS.filter((t) => t.status !== 'hidden');

      // 2. Buscamos usando el SearchService si hay un query
      if (searchQuery.trim()) {
        const searchResults = await searchService.search(searchQuery, {
          categoryId: (categoriaFiltrada !== 'todos' && categoriaFiltrada !== 'favoritas') ? categoriaFiltrada : undefined,
          type: 'tool'
        });
        results = results.filter((t) => searchResults.some((r) => r.id === t.id));
      } else {
        // Filtro local de categoría
        if (categoriaFiltrada !== 'todos' && categoriaFiltrada !== 'favoritas') {
          results = results.filter((t) => t.categoryId === categoriaFiltrada);
        }
      }

      // 3. Filtro local de favoritas
      if (categoriaFiltrada === 'favoritas') {
        results = results.filter((t) => t.esFavorito);
      }

      setHerramientasFiltradas(results);
    };

    filterAndSearch();
  }, [searchQuery, categoriaFiltrada]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity': return <Activity className="w-6 h-6 text-medblue-755" />;
      case 'Pills': return <Pill className="w-6 h-6 text-medteal-600" />;
      case 'Calculator': return <Calculator className="w-6 h-6 text-prisma-violet" />;
      case 'Waves': return <Waves className="w-6 h-6 text-medblue-500" />;
      case 'Wind': return <Wind className="w-6 h-6 text-sky-500" />;
      default: return <ShieldCheck className="w-6 h-6 text-prisma-emerald" />;
    }
  };

  const handleToolClick = (h: typeof MOCK_HERRAMIENTAS[0]) => {
    if (h.status !== 'soon') {
      navigate(h.ruta);
    }
  };

  // Agrupar herramientas filtradas por categoría
  const getToolsByCategory = (catId: string) => {
    return herramientasFiltradas.filter((t) => t.categoryId === catId);
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Encabezado y Aviso breve */}
      <div className="flex flex-col gap-2">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Las herramientas de PRISMA son recursos de apoyo educativo y clínico. No sustituyen el juicio profesional ni los protocolos institucionales.{' '}
          <button
            onClick={() => setIsDisclaimerOpen(true)}
            className="text-medblue-750 dark:text-medteal-400 font-bold hover:underline cursor-pointer focus-visible:outline-none"
          >
            Leer aviso completo
          </button>
        </p>
      </div>

      {/* Barra de Filtros y Búsqueda */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between shadow-xs transition-colors">
        
        {/* Categorías */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <button
            onClick={() => setCategoriaFiltrada('todos')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              categoriaFiltrada === 'todos'
                ? 'bg-medblue-700 border-medblue-700 text-white shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-805'
            }`}
          >
            Todas
          </button>
          
          <button
            onClick={() => setCategoriaFiltrada('favoritas')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 cursor-pointer ${
              categoriaFiltrada === 'favoritas'
                ? 'bg-amber-500 border-amber-500 text-white shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-805'
            }`}
          >
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>Favoritas</span>
          </button>

          {categoriasClinicas.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoriaFiltrada(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                categoriaFiltrada === cat.id
                  ? 'bg-medblue-700 border-medblue-700 text-white shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-805'
              }`}
            >
              {cat.nombre}
            </button>
          ))}
        </div>

        {/* Buscador */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500 dark:text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nombre o palabras clave..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl focus:outline-none focus:border-medblue-700 dark:focus:border-medteal-500 transition-colors text-slate-900 dark:text-white placeholder-slate-550 dark:placeholder-slate-400 focus:ring-2 focus:ring-medblue-500/20"
          />
        </div>
      </div>

      {/* Listado de herramientas agrupado por Categoría */}
      <div className="flex flex-col gap-8">
        {categoriasClinicas.map((cat) => {
          // Si estamos filtrando por una categoría distinta, no renderizar las demás
          if (categoriaFiltrada !== 'todos' && categoriaFiltrada !== 'favoritas' && categoriaFiltrada !== cat.id) {
            return null;
          }

          const toolsInCat = getToolsByCategory(cat.id);
          if (toolsInCat.length === 0) return null;

          return (
            <div key={cat.id} className="flex flex-col gap-4">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
                <h3 className="font-display font-extrabold text-base text-slate-800 dark:text-slate-200">
                  {cat.nombre}
                </h3>
                <p className="text-xxs text-slate-550 dark:text-slate-400">
                  {cat.descripcion}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {toolsInCat.map((h) => {
                  const isSoon = h.status === 'soon';
                  return (
                    <div 
                      key={h.id}
                      onClick={() => handleToolClick(h)}
                      aria-disabled={isSoon ? 'true' : undefined}
                      className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-sm transition-all relative overflow-hidden group ${
                        isSoon ? 'opacity-60 cursor-not-allowed select-none' : 'hover:shadow-md hover:border-medblue-500/20 cursor-pointer'
                      }`}
                    >
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl group-hover:bg-medblue-50 dark:group-hover:bg-slate-800/80 transition-colors">
                            {getIcon(h.icono)}
                          </div>
                          
                          {isSoon ? (
                            <span className="text-xxs px-2.5 py-1 rounded-full font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                              Próximamente
                            </span>
                          ) : (
                            <span className="text-xxs px-2.5 py-1 rounded-full font-bold uppercase bg-medteal-100 dark:bg-medteal-950 text-medteal-800 dark:text-medteal-300">
                              Demostración
                            </span>
                          )}
                        </div>

                        <div>
                          <h4 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-2 group-hover:text-medblue-750 dark:group-hover:text-medteal-400 transition-colors">
                            {h.nombre}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                            {h.descripcion}
                          </p>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                          <Star className={`w-3.5 h-3.5 ${h.esFavorito ? 'fill-amber-500 text-amber-500' : 'text-slate-300'}`} />
                          {h.categoria === 'clinica' ? 'Clínica' : 'General'}
                        </span>
                        
                        {!isSoon ? (
                          <span className="text-xs font-bold text-medblue-700 dark:text-medteal-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                            <span>Ingresar</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        ) : (
                          <span className="text-xs font-bold text-slate-400">
                            Próximamente
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {herramientasFiltradas.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center gap-4">
            <p className="text-sm text-slate-500 dark:text-slate-400 italic">
              No se encontraron herramientas que coincidan con la búsqueda.
            </p>
          </div>
        )}
      </div>

      {/* Modal Aviso de Uso Clínico */}
      {isDisclaimerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-xl relative animate-in fade-in zoom-in duration-200" role="dialog" aria-modal="true">
            <button
              onClick={() => setIsDisclaimerOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-550 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Cerrar"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex gap-3.5 items-start">
              <div className="p-2 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 rounded-lg">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-slate-100">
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
                onClick={() => setIsDisclaimerOpen(false)}
                className="px-5 py-2.5 bg-medblue-700 hover:bg-medblue-800 dark:bg-medteal-600 dark:hover:bg-medteal-700 text-white dark:text-slate-950 text-xs font-bold rounded-lg transition-colors shadow-sm focus-visible:outline-none cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
