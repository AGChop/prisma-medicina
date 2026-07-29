import React, { useState } from 'react';
import { 
  MOCK_CURSOS, 
  MOCK_DOCUMENTOS, 
  MOCK_CUESTIONARIO_POCUS 
} from '../../../data/mockData';
import { 
  GraduationCap, 
  BookOpen, 
  CheckSquare, 
  Clock, 
  FileText, 
  Download, 
  Play, 
  Check, 
  X,
  AlertCircle,
  Award
} from 'lucide-react';
import { Disclaimer } from '../../../components/Disclaimer';

export const Academia: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cursos' | 'biblioteca' | 'evaluaciones'>('cursos');
  
  // Estado para el cuestionario interactivo
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});
  const [calificado, setCalificado] = useState(false);
  const [nota, setNota] = useState(0);

  const handleSeleccionarRespuesta = (preguntaId: string, opcionIndex: string) => {
    if (calificado) return;
    setRespuestas(prev => ({
      ...prev,
      [preguntaId]: opcionIndex
    }));
  };

  const handleCalificar = () => {
    let correctas = 0;
    const preguntas = MOCK_CUESTIONARIO_POCUS.preguntas;
    
    preguntas.forEach(p => {
      if (respuestas[p.id] === p.respuestaCorrecta) {
        correctas++;
      }
    });

    const notaCalculada = Math.round((correctas / preguntas.length) * 100);
    setNota(notaCalculada);
    setCalificado(true);
  };

  const handleReiniciarCuestionario = () => {
    setRespuestas({});
    setCalificado(false);
    setNota(0);
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Subnavegación de Pestañas */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 rounded-2xl flex gap-1 shadow-xs transition-colors">
        {[
          { id: 'cursos', label: 'Cursos Disponibles', icon: <GraduationCap className="w-4 h-4" /> },
          { id: 'biblioteca', label: 'Biblioteca Académica', icon: <BookOpen className="w-4 h-4" /> },
          { id: 'evaluaciones', label: 'Autoevaluaciones (Quiz)', icon: <CheckSquare className="w-4 h-4" /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center justify-center gap-2 flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-medblue-700 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Contenido según la pestaña */}
      <div className="flex flex-col gap-6">
        
        {/* PESTAÑA: CURSOS */}
        {activeTab === 'cursos' && (
          <div className="grid md:grid-cols-2 gap-6">
            {MOCK_CURSOS.map((curso) => (
              <div 
                key={curso.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {curso.portada && (
                    <img 
                      src={curso.portada} 
                      alt={curso.titulo} 
                      className="w-full h-44 object-cover" 
                    />
                  )}
                  <div className="p-6 flex flex-col gap-3">
                    <h3 className="font-display font-extrabold text-lg text-slate-850 dark:text-slate-100">
                      {curso.titulo}
                    </h3>
                    <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed">
                      {curso.descripcion}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-slate-100 dark:border-slate-850 flex flex-col gap-4">
                  {/* Progreso del curso */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-xxs font-bold">
                      <span className="text-slate-400">PROGRESO</span>
                      <span className="text-medblue-750 dark:text-medteal-400">{curso.progreso ?? 0}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5">
                      <div 
                        className="bg-gradient-to-r from-medblue-700 to-medteal-500 h-1.5 rounded-full" 
                        style={{ width: `${curso.progreso ?? 0}%` }}
                      ></div>
                    </div>
                  </div>

                  <button
                    onClick={() => alert(`El temario del curso "${curso.titulo}" está estructurado en el código. La navegación de lecciones interactivas se habilitará en la Fase 2.`)}
                    className="w-full py-2 bg-slate-50 dark:bg-slate-850 hover:bg-medblue-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{(curso.progreso ?? 0) > 0 ? 'Continuar Curso' : 'Iniciar Curso'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PESTAÑA: BIBLIOTECA */}
        {activeTab === 'biblioteca' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100">
                Biblioteca Académica
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Materiales de estudio, lecturas recomendadas e infografías del Servicio de Medicina.
              </p>
            </div>

            <div className="flex flex-col gap-3 mt-2">
              {MOCK_DOCUMENTOS.filter(d => d.categoria === 'Académico').map((doc) => (
                <div 
                  key={doc.id}
                  className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-800 rounded-xl flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="p-2 bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-400 rounded-lg flex-shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-bold text-slate-805 dark:text-slate-200 truncate">{doc.nombre}</span>
                      <span className="text-xxs text-slate-450">{doc.descripcion}</span>
                      <span className="text-xxs text-slate-400 mt-0.5">Tamaño: {(doc.tamanoBytes / 1024 / 1024).toFixed(2)} MB &bull; Subido: {doc.fechaSubida}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => alert('Descarga demostrativa. El enlace al archivo se activará en la Fase 2 con Supabase Storage.')}
                    className="p-2 bg-white dark:bg-slate-800 border border-slate-250 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-medblue-750 rounded-lg shadow-xs hover:shadow-sm"
                    title="Descargar archivo"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PESTAÑA: EVALUACIONES (QUIZ INTERACTIVO MOCK) */}
        {activeTab === 'evaluaciones' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-6">
            
            {/* Cabecera del Quiz */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-150 dark:border-slate-800">
              <div className="flex flex-col gap-1">
                <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100">
                  {MOCK_CUESTIONARIO_POCUS.titulo}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {MOCK_CUESTIONARIO_POCUS.descripcion}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-650 dark:text-slate-300">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>Sin límite de tiempo</span>
              </div>
            </div>

            {/* Resultado Calificación */}
            {calificado && (
              <div className="p-5 bg-gradient-to-br from-medblue-800 to-medblue-950 text-white rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white/10 rounded-full">
                    <Award className="w-8 h-8 text-medteal-400" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xxs text-slate-400 uppercase tracking-widest font-bold">Nota Obtenida</span>
                    <span className="text-3xl font-display font-extrabold">{nota} / 100</span>
                  </div>
                </div>
                
                <div className="flex flex-col items-center sm:items-end gap-2">
                  <span className="text-xs font-medium text-slate-350">
                    {nota >= 70 ? '¡Excelente! Has aprobado la autoevaluación.' : 'Repasa las explicaciones e inténtalo de nuevo.'}
                  </span>
                  <button
                    onClick={handleReiniciarCuestionario}
                    className="px-4 py-1.5 bg-medteal-500 hover:bg-medteal-600 text-slate-900 text-xs font-bold rounded-lg transition-colors"
                  >
                    Volver a Intentar
                  </button>
                </div>
              </div>
            )}

            {/* Preguntas */}
            <div className="flex flex-col gap-6">
              {MOCK_CUESTIONARIO_POCUS.preguntas.map((p, pIdx) => {
                const respuestaUsuario = respuestas[p.id];
                const esCorrecta = respuestaUsuario === p.respuestaCorrecta;

                return (
                  <div 
                    key={p.id}
                    className={`p-5 border rounded-xl flex flex-col gap-4 transition-colors ${
                      calificado
                        ? esCorrecta
                          ? 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-500/5'
                          : 'border-red-200 dark:border-red-900/50 bg-red-500/5'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/60'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-3">
                      <h4 className="font-semibold text-slate-850 dark:text-slate-100 text-sm md:text-base leading-relaxed">
                        {pIdx + 1}. {p.texto}
                      </h4>
                      {calificado && (
                        <span>
                          {esCorrecta ? (
                            <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <X className="w-5 h-5 text-red-650 dark:text-red-400" />
                          )}
                        </span>
                      )}
                    </div>

                    {/* Opciones */}
                    <div className="flex flex-col gap-2">
                      {p.opciones.map((opcion, oIdx) => {
                        const strIdx = String(oIdx);
                        const estaSeleccionada = respuestaUsuario === strIdx;
                        const esCorrectaOpcion = p.respuestaCorrecta === strIdx;

                        let optionStyle = "border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800";
                        
                        if (estaSeleccionada && !calificado) {
                          optionStyle = "border-medblue-750 bg-medblue-50/50 dark:border-medteal-500 dark:bg-slate-800/80 font-semibold";
                        } else if (calificado) {
                          if (esCorrectaOpcion) {
                            optionStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-semibold";
                          } else if (estaSeleccionada && !esCorrectaOpcion) {
                            optionStyle = "border-red-500 bg-red-500/10 text-red-800 dark:text-red-300";
                          } else {
                            optionStyle = "border-slate-200 dark:border-slate-850 opacity-60";
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            disabled={calificado}
                            onClick={() => handleSeleccionarRespuesta(p.id, strIdx)}
                            className={`w-full text-left p-3.5 text-xs md:text-sm rounded-xl border flex items-center justify-between transition-all ${optionStyle}`}
                          >
                            <span>{opcion}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Retroalimentación en Calificado */}
                    {calificado && p.retroalimentacion && (
                      <div className="mt-2 p-3 bg-slate-100 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-xs leading-relaxed flex gap-2">
                        <AlertCircle className="w-4.5 h-4.5 text-slate-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-700 dark:text-slate-350">Explicación: </strong>
                          <span className="text-slate-600 dark:text-slate-400">{p.retroalimentacion}</span>
                        </div>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>

            {/* Acción de Envío */}
            {!calificado && (
              <button
                onClick={handleCalificar}
                disabled={Object.keys(respuestas).length < MOCK_CUESTIONARIO_POCUS.preguntas.length}
                className="w-full py-3 bg-medblue-700 hover:bg-medblue-800 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-md transition-colors"
              >
                Calificar Respuestas
              </button>
            )}

          </div>
        )}

      </div>

      <Disclaimer />
    </div>
  );
};
