import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRole } from '../../context/RoleContext';
import { ShieldCheck, Mail, Lock, LogIn, ArrowRight } from 'lucide-react';
import { Disclaimer } from '../../components/Disclaimer';

export const IniciarSesion: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setRol } = useRole();
  const navigate = useNavigate();

  const handleDemoLogin = (rolSeleccionado: any) => {
    setRol(rolSeleccionado);
    navigate('/app');
  };

  const handleFormLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Por favor complete todos los campos');
      return;
    }
    // Para fines de esta demo de navegación, si completan los datos ingresa como Residente por defecto
    setRol('Residente');
    navigate('/app');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 md:py-20 flex flex-col gap-8">
      
      {/* Encabezado */}
      <div className="flex flex-col gap-2.5 text-center">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-medblue-700 to-medteal-500 flex items-center justify-center shadow-md mx-auto mb-2">
          <LogIn className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-3xl font-display font-extrabold tracking-tight">
          Iniciar Sesión
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Accede al entorno académico e informativo de PRISMA Medicina.
        </p>
      </div>

      {/* Selector Demo Rápida */}
      <div className="p-5 bg-slate-50 dark:bg-slate-900/60 text-slate-800 dark:text-slate-100 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col gap-4 shadow-sm relative overflow-hidden">
        <div className="absolute top-[-30px] right-[-30px] w-24 h-24 rounded-full bg-medteal-500/10 blur-xl"></div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-medteal-600 dark:text-medteal-400" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Explorar la demostración según el rol</h2>
          </div>
          <span className="text-xxs font-extrabold uppercase tracking-widest bg-medteal-100 dark:bg-medteal-950/50 text-medteal-750 dark:text-medteal-400 px-2 py-0.5 rounded">
            Demostración
          </span>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-350 leading-normal">
          Selecciona un perfil ficticio para conocer cómo cambia el contenido y la navegación de PRISMA Medicina. Estos accesos son únicamente demostrativos y no corresponden a cuentas reales.
        </p>
        <div className="flex flex-col gap-2 mt-1">
          <button
            onClick={() => handleDemoLogin('Residente')}
            className="flex items-center justify-between w-full py-2.5 px-4 text-xs font-bold bg-white dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-lg transition-colors border border-slate-200 dark:border-slate-750 text-left shadow-xs cursor-pointer"
          >
            <span>Explorar como residente</span>
            <ArrowRight className="w-3.5 h-3.5 text-medteal-600 dark:text-medteal-400" />
          </button>
          <button
            onClick={() => handleDemoLogin('Docente')}
            className="flex items-center justify-between w-full py-2.5 px-4 text-xs font-bold bg-white dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-lg transition-colors border border-slate-200 dark:border-slate-750 text-left shadow-xs cursor-pointer"
          >
            <span>Explorar como docente</span>
            <ArrowRight className="w-3.5 h-3.5 text-prisma-pink" />
          </button>
          <button
            onClick={() => handleDemoLogin('Administrador')}
            className="flex items-center justify-between w-full py-2.5 px-4 text-xs font-bold bg-white dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-lg transition-colors border border-slate-200 dark:border-slate-750 text-left shadow-xs cursor-pointer"
          >
            <span>Explorar como administrador</span>
            <ArrowRight className="w-3.5 h-3.5 text-prisma-violet" />
          </button>
        </div>
      </div>

      {/* Formulario Falso */}
      <form 
        onSubmit={handleFormLogin}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-sm"
      >
        <span className="text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider block">O usa tus credenciales</span>
        
        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/25 text-red-500 rounded-lg text-xs font-semibold">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-350">
            Correo Electrónico
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              placeholder="ejemplo@hospitalalajuela.go.cr"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-medblue-700 dark:focus:border-medteal-500 transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-350">
              Contraseña
            </label>
            <span className="text-xxs font-semibold text-medblue-700 dark:text-medteal-400 hover:underline cursor-not-allowed">
              ¿Olvidó su contraseña?
            </span>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-850 border border-slate-250 dark:border-slate-750 rounded-lg focus:outline-none focus:border-medblue-700 dark:focus:border-medteal-500 transition-colors"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-2 py-2.5 font-bold text-sm bg-medblue-700 hover:bg-medblue-800 text-white rounded-lg shadow-md transition-colors flex items-center justify-center gap-2"
        >
          <span>Acceder</span>
        </button>
      </form>

      <Disclaimer />
    </div>
  );
};
