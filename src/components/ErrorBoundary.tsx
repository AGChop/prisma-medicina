import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-[400px] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 flex flex-col items-center text-center gap-6 shadow-md transition-all">
            <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900/50 flex items-center justify-center text-red-650 dark:text-red-400">
              <AlertTriangle className="w-8 h-8" />
            </div>
            
            <div className="flex flex-col gap-2">
              <h2 className="font-display font-extrabold text-xl text-slate-850 dark:text-slate-100">
                Algo salió mal en esta sección
              </h2>
              <p className="text-sm text-slate-550 dark:text-slate-400 leading-relaxed">
                El componente ha experimentado un error inesperado de renderizado. El resto de la plataforma sigue activa y segura.
              </p>
              {this.state.error && (
                <pre className="mt-2 text-xxs bg-slate-50 dark:bg-slate-950 text-red-600 dark:text-red-400 p-3 rounded-lg overflow-x-auto text-left max-w-xs mx-auto border border-slate-100 dark:border-slate-850 font-mono">
                  {this.state.error.message}
                </pre>
              )}
            </div>

            <button
              onClick={this.handleReset}
              className="px-5 py-2.5 bg-medblue-700 hover:bg-medblue-800 dark:bg-medteal-600 dark:hover:bg-medteal-750 text-white dark:text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Recargar Sección</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
export default ErrorBoundary;
