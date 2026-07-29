import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MOCK_HERRAMIENTAS } from '../../data/mockData';
import { CATEGORIES_CONFIG } from '../../data/registry';
import { searchService, resolveView } from '../../services/SearchService';
import { Activity, Pill, Calculator, Waves, Wind, ShieldCheck, Lock, Search, X, AlertCircle } from 'lucide-react';

export const HerramientasPublicas: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoriaFiltrada, setCategoriaFiltrada] = useState('todos');
  const [estadoFiltrado, setEstadoFiltrado] = useState('todos');
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const [filteredTools, setFilteredTools] = useState<typeof MOCK_HERRAMIENTAS>([]);
  const navigate = useNavigate();

  // Filtrar categorías que sean clínicas
  const categoriasClinicas = CATEGORIES_CONFIG.filter(
    (c) => c.slug === 'clinica' && c.id !== 'cat-clinica'
  );

  useEffect(() => {
    const filterAndSearch = async () => {
      // 1. Empezamos con el listado completo excluyendo las herramientas ocultas
      let results = MOCK_HERRAMIENTAS.filter((t) => t.status !== 'hidden');

      // 2. Aplicamos la búsqueda usando el SearchService
      if (searchQuery.trim()) {
        const searchResults = await searchService.search(searchQuery, {
          categoryId: categoriaFiltrada === 'todos' ? undefined : categoriaFiltrada
        });
        results = results.filter((t) => searchResults.some((r) => r.id === t.id && r.type === 'tool'));
      } else {
        // Si no hay consulta de búsqueda, filtramos localmente por categoría
        if (categoriaFiltrada !== 'todos') {
          results = results.filter((t) => t.categoryId === categoriaFiltrada);
        }
      }

      // 3. Aplicamos el filtro por estado de desarrollo
      if (estadoFiltrado !== 'todos') {
        results = results.filter((t) => {
          if (estadoFiltrado === 'demo') return t.status === 'demo';
          if (estadoFiltrado === 'soon') return t.status === 'soon';
          return true;
        });
      }

      setFilteredTools(results);
    };

    filterAndSearch();
  }, [searchQuery, categoriaFiltrada, estadoFiltrado]);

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

  const getPublicToolsCountByCategory = (categoryId: string) => {
    return MOCK_HERRAMIENTAS.filter(
      (h) => h.categoryId === categoryId && h.status !== 'hidden'
    ).length;
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setCategoriaFiltrada('todos');
    setEstadoFiltrado('todos');
  };

  const currentView = resolveView(searchQuery, categoriaFiltrada, estadoFiltrado);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 flex flex-col gap-10">
      
      {/* Encabezado */}
      <div className="flex flex-col gap-4 text-center items-center">
        <h1 className="text-4xl font-display font-extrabold tracking-tight">
          Herramientas clínicas
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Las herramientas de PRISMA son recursos de apoyo educativo y clínico. No sustituyen el juicio profesional ni los protocolos institucionales.{' '}
          <button
            onClick={() => setIsDisclaimerOpen(true)}
            className="text-medblue-750 dark:text-medteal-400 font-bold hover:underline cursor-pointer focus-visible:outline-none"
          >
            Leer aviso completo
          </button>
        </p>
      </div>

      {/* Buscador y Filtros */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl flex flex-col lg:flex-row gap-4 items-center justify-between shadow-xs transition-colors">
        
        {/* Controles de Filtrado */}
        <div className="flex flex-wrap gap-3 w-full lg:w-auto">
          {/* Selector de Categoría */}
          <div className="flex flex-col gap-1 flex-grow sm:flex-grow-0">
            <label htmlFor="category-select" className="text-xxs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Categoría
            </label>
            <select
              id="category-select"
              value={categoriaFiltrada}
              onChange={(e) => setCategoriaFiltrada(e.target.value)}
              className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-medblue-700 dark:focus:border-medteal-500 focus:ring-2 focus:ring-medblue-500/20 focus-visible:outline-none transition-colors cursor-pointer"
            >
              <option value="todos" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Todas las categorías</option>
              {categoriasClinicas.map((cat) => (
                <option key={cat.id} value={cat.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Selector de Estado */}
          <div className="flex flex-col gap-1 flex-grow sm:flex-grow-0">
            <label htmlFor="status-select" className="text-xxs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Estado
            </label>
            <select
              id="status-select"
              value={estadoFiltrado}
              onChange={(e) => setEstadoFiltrado(e.target.value)}
              className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white focus:border-medblue-700 dark:focus:border-medteal-500 focus:ring-2 focus:ring-medblue-500/20 focus-visible:outline-none transition-colors cursor-pointer"
            >
              <option value="todos" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Todos los estados</option>
              <option value="demo" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Disponibles / Demostración</option>
              <option value="soon" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">En desarrollo / Próximamente</option>
            </select>
          </div>
        </div>

        {/* Buscador */}
        <div className="relative w-full lg:w-80 flex flex-col gap-1">
          <label htmlFor="search-input" className="text-xxs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Buscar herramienta
          </label>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 dark:text-slate-400" />
            <input
              id="search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Escribe 'VeXUS', 'POCUS', etc..."
              className="w-full pl-10 pr-10 py-2 text-xs bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:border-medblue-700 dark:focus:border-medteal-500 focus:ring-2 focus:ring-medblue-500/20 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer transition-colors"
                aria-label="Limpiar búsqueda"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grid Condicional: Categorías vs Resultados Planos */}
      {currentView === 'categories' ? (
        /* Vista de Categorías */
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoriasClinicas.map((cat) => {
            const path = cat.path || '';
            const count = getPublicToolsCountByCategory(cat.id);
            return (
              <div
                key={cat.id}
                onClick={() => navigate(`/herramientas/${path}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/herramientas/${path}`);
                  }
                }}
                tabIndex={0}
                role="link"
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-medblue-500/20 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-medblue-500/50"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                      {getIcon(
                        cat.id === 'cat-diagnostico' ? 'Activity' :
                        cat.id === 'cat-farmacologia' ? 'Pills' :
                        cat.id === 'cat-calculadoras' ? 'Calculator' :
                        cat.id === 'cat-monitorizacion' ? 'Wind' : 'ShieldCheck'
                      )}
                    </div>
                    <span className="text-xxs px-2.5 py-1 rounded-full font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                      {count} {count === 1 ? 'módulo' : 'módulos'}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-2">
                      {cat.nombre}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {cat.descripcion}
                    </p>
                  </div>
                </div>
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 flex justify-end">
                  <span className="text-xs font-bold text-medblue-700 dark:text-cyan-400 hover:text-medblue-800 dark:hover:text-cyan-300 transition-colors focus:outline-none focus-visible:underline active:opacity-80">
                    Ver herramientas &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Vista de Herramientas Planas */
        filteredTools.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center gap-4">
            <p className="text-sm text-slate-500 dark:text-slate-400 italic">
              No se encontraron herramientas clínicas que coincidan con los filtros seleccionados.
            </p>
            <button
              onClick={handleClearFilters}
              className="px-4 py-2 text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              Limpiar filtros y búsqueda
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTools.map((h) => {
              const isSoon = h.status === 'soon';
              const categoryObj = CATEGORIES_CONFIG.find((c) => c.id === h.categoryId);
              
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
                      {categoryObj && (
                        <span className="text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide block mb-1">
                          {categoryObj.nombre}
                        </span>
                      )}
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
        )
      )}

      {/* Tarjeta de Solicitud */}
      <div className="bg-gradient-to-r from-medblue-50 to-medteal-50/50 dark:from-slate-900/60 dark:to-slate-900/40 border border-medblue-100 dark:border-slate-800 p-8 rounded-2xl text-center flex flex-col items-center gap-4 max-w-3xl mx-auto mt-6">
        <h3 className="text-xl font-display font-bold">¿Deseas utilizar estas herramientas en tu labor diaria?</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Para ver el funcionamiento clínico interactivo de LOCUS POCUS o FarmaGuide, solicita acceso a tu cuenta personal o inicia sesión utilizando una de nuestras clases demostrativas pre-aprobadas.
        </p>
        <div className="flex gap-4">
          <Link
            to="/solicitar-acceso"
            className="px-5 py-2.5 text-xs font-bold bg-medblue-700 hover:bg-medblue-850 text-white rounded-lg transition-colors shadow-md cursor-pointer"
          >
            Crear Solicitud
          </Link>
          <Link
            to="/iniciar-sesion"
            className="px-5 py-2.5 text-xs font-bold bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Demo Rápida
          </Link>
        </div>
      </div>

      {/* Modal Aviso de Uso Clínico */}
      {isDisclaimerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-xl relative animate-in fade-in zoom-in duration-200" role="dialog" aria-modal="true">
            <button
              onClick={() => setIsDisclaimerOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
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
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  PRISMA Medicina es una plataforma independiente de apoyo académico, informativo y administrativo del Servicio de Medicina del Hospital San Rafael de Alajuela.
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
                  No sustituye los sistemas institucionales, las fuentes clínicas oficiales ni el criterio o protocolos médicos oficiales de la CCSS.
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-red-650 dark:text-red-400 font-bold">
                  Queda estrictamente prohibido utilizar esta plataforma para almacenar o procesar información de salud identificable de pacientes.
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setIsDisclaimerOpen(false)}
                className="px-5 py-2.5 bg-medblue-700 hover:bg-medblue-850 dark:bg-medteal-600 dark:hover:bg-medteal-700 text-white dark:text-slate-950 text-xs font-bold rounded-lg transition-colors shadow-sm focus-visible:outline-none cursor-pointer"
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
