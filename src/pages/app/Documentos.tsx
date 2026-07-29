import React, { useState } from 'react';
import { MOCK_DOCUMENTOS } from '../../data/mockData';
import { FileText, Download, Folder, Search } from 'lucide-react';
import { Disclaimer } from '../../components/Disclaimer';

export const Documentos: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoriaFiltrada, setCategoriaFiltrada] = useState('todos');

  const categorias = ['todos', 'Normativas y Protocolos', 'Distribución y Roles', 'Académico'];

  const handleDownload = (nombre: string) => {
    alert(`Descarga de: "${nombre}". El enlace al archivo se activará en la Fase 2 con Supabase Storage.`);
  };

  const documentosFiltrados = MOCK_DOCUMENTOS.filter(doc => {
    const coincideBusqueda = doc.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             doc.descripcion.toLowerCase().includes(searchQuery.toLowerCase());
    const coincideCategoria = categoriaFiltrada === 'todos' || doc.categoria === categoriaFiltrada;
    
    return coincideBusqueda && coincideCategoria;
  });

  return (
    <div className="flex flex-col gap-6">
      
      {/* Barra de Filtros */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between shadow-xs">
        
        {/* Categorías */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaFiltrada(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                categoriaFiltrada === cat
                  ? 'bg-medblue-700 border-medblue-700 text-white shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-850 border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat === 'todos' ? 'Todos los Documentos' : cat}
            </button>
          ))}
        </div>

        {/* Buscador */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nombre o descripción..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-xl focus:outline-none focus:border-medblue-700 dark:focus:border-medteal-500 transition-colors text-slate-800 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Grid / Lista de Documentos */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
        <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 flex items-center gap-2">
          <Folder className="w-5 h-5 text-medblue-700 dark:text-medteal-500" />
          <span>Repositorio de Documentos Recientes</span>
        </h3>

        {documentosFiltrados.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-450 italic py-6 text-center">
            No se encontraron documentos en esta categoría con el filtro actual.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {documentosFiltrados.map((doc) => (
              <div 
                key={doc.id}
                className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-800 rounded-xl flex items-center justify-between gap-4 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 bg-medblue-50 dark:bg-slate-800 text-medblue-700 dark:text-medteal-400 rounded-lg flex-shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-bold text-slate-805 dark:text-slate-200 truncate">{doc.nombre}</span>
                    <span className="text-xxs text-slate-450 truncate">{doc.descripcion}</span>
                    <span className="text-xxs text-slate-400 mt-0.5">
                      Categoría: <strong className="text-slate-500">{doc.categoria}</strong> &bull; Tamaño: {(doc.tamanoBytes / 1024 / 1024).toFixed(2)} MB &bull; Subido: {doc.fechaSubida}
                    </span>
                  </div>
                </div>
                
                <button 
                  onClick={() => handleDownload(doc.nombre)}
                  className="p-2.5 bg-white dark:bg-slate-800 border border-slate-250 dark:border-slate-700 text-slate-650 dark:text-slate-300 hover:text-medblue-750 rounded-lg shadow-xs hover:shadow-sm transition-all"
                  title="Descargar archivo"
                >
                  <Download className="w-4.5 h-4.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <Disclaimer />
    </div>
  );
};
