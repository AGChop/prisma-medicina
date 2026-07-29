import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, ClipboardList, CheckCircle2, ArrowRight } from 'lucide-react';
import { Disclaimer } from '../../components/Disclaimer';

export const SolicitarAcceso: React.FC = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [rolSolicitado, setRolSolicitado] = useState('Residente');
  const [cargo, setCargo] = useState('');
  const [motivo, setMotivo] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre || !email || !cargo || !motivo) {
      alert('Por favor complete todos los campos requeridos.');
      return;
    }
    // Simular envío de solicitud
    setEnviado(true);
  };

  if (enviado) {
    return (
      <div className="max-w-md mx-auto px-4 py-12 md:py-20 flex flex-col gap-8 text-center items-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center border border-emerald-200 dark:border-emerald-900/50 text-emerald-600 dark:text-emerald-400 mb-2">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div className="flex flex-col gap-2.5">
          <h1 className="text-3xl font-display font-extrabold tracking-tight">
            Solicitud Registrada
          </h1>
          <p className="text-sm text-slate-650 dark:text-slate-350 max-w-sm mx-auto leading-relaxed">
            Estimado/a <strong>{nombre}</strong>, su solicitud para el rol de <strong>{rolSolicitado}</strong> ha sido enviada con éxito.
          </p>
        </div>

        <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-xs text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed text-left">
          <span className="font-semibold block text-slate-800 dark:text-slate-200 mb-1.5 uppercase tracking-wider text-xxs">¿Qué ocurre ahora?</span>
          <ol className="list-decimal list-inside flex flex-col gap-2">
            <li>La jefatura del Servicio de Medicina verificará tus datos de vinculación hospitalaria.</li>
            <li>Se validará tu correo electrónico institucional.</li>
            <li>Recibirás un correo electrónico de confirmación con las credenciales provisionales en un plazo aproximado de 24 a 48 horas.</li>
          </ol>
        </div>

        <div className="flex gap-4">
          <Link
            to="/iniciar-sesion"
            className="px-5 py-2.5 text-xs font-bold bg-medblue-700 hover:bg-medblue-800 text-white rounded-lg transition-colors shadow-md flex items-center gap-1.5"
          >
            <span>Ir al Inicio de Sesión</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12 md:py-20 flex flex-col gap-8">
      
      {/* Encabezado */}
      <div className="flex flex-col gap-2.5 text-center">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-medblue-700 to-medteal-500 flex items-center justify-center shadow-md mx-auto mb-2">
          <UserPlus className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-3xl font-display font-extrabold tracking-tight">
          Solicitar Acceso
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          Crea una solicitud de registro. Un administrador validará tu perfil hospitalario antes de activar tu cuenta.
        </p>
      </div>

      <form 
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col gap-5 shadow-sm"
      >
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-850">
          <ClipboardList className="w-5 h-5 text-medblue-700 dark:text-medteal-400" />
          <span className="font-semibold text-slate-850 dark:text-slate-100 text-sm">Formulario de Registro</span>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-350">
            Nombre Completo *
          </label>
          <input
            type="text"
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej: Dra. Ana Rodríguez"
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-medblue-700 dark:focus:border-medteal-500 transition-colors"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-350">
              Correo Institucional (o Personal) *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ana.rodriguez@hospitalalajuela.go.cr"
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-medblue-700 dark:focus:border-medteal-500 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-350">
              Rol del Servicio Requerido *
            </label>
            <select
              value={rolSolicitado}
              onChange={(e) => setRolSolicitado(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-medblue-700 dark:focus:border-medteal-500 transition-colors text-slate-800 dark:text-slate-100"
            >
              <option value="Residente">Residente de Medicina</option>
              <option value="Médico del Servicio">Médico del Servicio (Especialista)</option>
              <option value="Docente">Docente / Tutor Posgrado</option>
              <option value="Invitado">Médico General / Interno Universitario</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-350">
            Especialidad o Cargo Actual *
          </label>
          <input
            type="text"
            required
            value={cargo}
            onChange={(e) => setCargo(e.target.value)}
            placeholder="Ej: Residente R3 de Medicina Interna / Cardiólogo Asistente"
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-medblue-700 dark:focus:border-medteal-500 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-350">
            Justificación del Acceso y Código Profesional *
          </label>
          <textarea
            required
            rows={3}
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            placeholder="Detalla tu vinculación con el Servicio de Medicina (Ej. Código del Colegio de Médicos #XXXXX o servicio de rotación actual)"
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-medblue-700 dark:focus:border-medteal-500 transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-2 py-3 font-bold text-sm bg-medblue-700 hover:bg-medblue-800 text-white rounded-lg shadow-md transition-colors"
        >
          Enviar Solicitud
        </button>
      </form>

      <Disclaimer />
    </div>
  );
};
