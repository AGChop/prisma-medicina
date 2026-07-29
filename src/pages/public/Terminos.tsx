import React from 'react';
import { BookOpen } from 'lucide-react';
import { Disclaimer } from '../../components/Disclaimer';

export const Terminos: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 md:py-20 flex flex-col gap-8">
      <div className="flex flex-col gap-3 text-center">
        <h1 className="text-3xl font-display font-extrabold tracking-tight">
          Términos de Uso
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-450">
          Última actualización: 28 de Julio, 2026.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col gap-6 shadow-sm text-slate-700 dark:text-slate-350 text-sm leading-relaxed">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-850">
          <BookOpen className="w-5 h-5 text-medblue-750 dark:text-medteal-500" />
          <span className="font-semibold text-slate-850 dark:text-slate-100 text-sm">Condiciones Generales de Uso</span>
        </div>

        <section className="flex flex-col gap-2">
          <h3 className="font-bold text-slate-850 dark:text-slate-200">1. Aceptación de los Términos</h3>
          <p>
            Al solicitar acceso y utilizar la plataforma PRISMA Medicina, usted declara ser un profesional o estudiante de salud vinculado al Servicio de Medicina del Hospital San Rafael de Alajuela y acepta cumplir con las normas de uso ético, académico y clínico aquí establecidas.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="font-bold text-slate-850 dark:text-slate-200">2. Propósito y Limitación de Responsabilidad</h3>
          <p>
            PRISMA Medicina es un recurso informativo de apoyo. La información clínica y farmacológica provista proviene de literatura médica consolidada y guías locales, pero <strong>no reemplaza de ninguna manera el juicio crítico del profesional de salud tratante ni la consulta directa de las fuentes oficiales autorizadas.</strong> El personal médico es el único responsable de la toma de decisiones clínicas y de dosificación.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="font-bold text-slate-850 dark:text-slate-200">3. Prohibición de Registro de Datos de Pacientes</h3>
          <p>
            Queda estrictamente prohibido introducir, cargar, adjuntar o ingresar a la plataforma cualquier tipo de información que permita identificar a un paciente (nombres, números de identificación, números de expediente, fotografías de rostros, o datos sensibles). El uso indebido de la plataforma para almacenar datos confidenciales de pacientes dará lugar a la suspensión inmediata de la cuenta y al reporte a las autoridades del hospital.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="font-bold text-slate-850 dark:text-slate-200">4. Uso de Cuentas y Credenciales</h3>
          <p>
            El acceso a las áreas privadas es personal e intransferible. Cada usuario debe velar por la seguridad de sus credenciales. La administración se reserva el derecho de auditar los accesos y suspender cuentas inactivas, con sospecha de uso compartido, o que violen las directrices del servicio.
          </p>
        </section>
      </div>

      <Disclaimer />
    </div>
  );
};
