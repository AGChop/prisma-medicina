import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Disclaimer } from '../../components/Disclaimer';

export const Privacidad: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 md:py-20 flex flex-col gap-8">
      <div className="flex flex-col gap-3 text-center">
        <h1 className="text-3xl font-display font-extrabold tracking-tight">
          Aviso de Privacidad
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-450">
          Última actualización: 28 de Julio, 2026.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col gap-6 shadow-sm text-slate-700 dark:text-slate-350 text-sm leading-relaxed">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-850">
          <ShieldCheck className="w-5 h-5 text-medteal-600 dark:text-medteal-500" />
          <span className="font-semibold text-slate-850 dark:text-slate-100 text-sm">Compromiso de Privacidad y Seguridad</span>
        </div>

        <section className="flex flex-col gap-2">
          <h3 className="font-bold text-slate-850 dark:text-slate-200">1. Principio Fundamental</h3>
          <p>
            PRISMA Medicina es una plataforma web independiente orientada al apoyo formativo, clínico e informativo del Servicio de Medicina del Hospital San Rafael de Alajuela. <strong>Bajo ninguna circunstancia la plataforma recopila, procesa ni almacena información personal o clínica identificable de pacientes.</strong> No es un expediente electrónico ni un registro médico oficial.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="font-bold text-slate-850 dark:text-slate-200">2. Datos de los Usuarios Autorizados</h3>
          <p>
            Para registrarse y acceder a la plataforma como profesional de la salud, recopilamos:
          </p>
          <ul className="list-disc list-inside ml-4 flex flex-col gap-1">
            <li>Nombre completo y apellidos.</li>
            <li>Dirección de correo electrónico (institucional o personal).</li>
            <li>Rol o especialidad y cargo dentro del hospital.</li>
            <li>Justificación de acceso que incluye el código de colegiado médico.</li>
          </ul>
          <p className="mt-1">
            Estos datos se utilizan exclusivamente para la autenticación en el sistema, la validación del perfil por parte de los administradores y la personalización del dashboard de acuerdo al rol del profesional.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="font-bold text-slate-850 dark:text-slate-200">3. Seguridad del Portal</h3>
          <p>
            La plataforma utiliza cifrado mediante HTTPS en todas sus conexiones y almacenamiento seguro de datos una vez integrado el servicio de Supabase. El acceso a los recursos administrativos está restringido mediante roles validados de forma manual por la jefatura del servicio.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="font-bold text-slate-850 dark:text-slate-200">4. Modificaciones</h3>
          <p>
            Nos reservamos el derecho de modificar este aviso de privacidad para adaptarlo a nuevas guías hospitalarias o regulaciones institucionales de manejo de datos. Cualquier actualización será notificada a través del widget de avisos en el dashboard privado de la plataforma.
          </p>
        </section>
      </div>

      <Disclaimer />
    </div>
  );
};
