import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
      aria-label={`Modo activo: ${theme === 'light' ? 'Claro' : 'Oscuro'}. Cambiar a modo ${theme === 'light' ? 'oscuro' : 'claro'}.`}
      title={`Modo activo: ${theme === 'light' ? 'Claro' : 'Oscuro'}. Cambiar a modo ${theme === 'light' ? 'oscuro' : 'claro'}.`}
    >
      {theme === 'light' ? (
        <Sun className="w-5 h-5 text-amber-500" />
      ) : (
        <Moon className="w-5 h-5 text-medblue-300" />
      )}
    </button>
  );
};
