import React, { lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Proveedores de Contexto
import { ThemeProvider } from './context/ThemeContext';
import { RoleProvider } from './context/RoleContext';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { AppLayout } from './layouts/AppLayout';

// Páginas Públicas (Lazy)
const Home = lazy(() => import('./pages/public/Home').then(m => ({ default: m.Home })));
const AcercaDe = lazy(() => import('./pages/public/AcercaDe').then(m => ({ default: m.AcercaDe })));
const HerramientasPublicas = lazy(() => import('./pages/public/HerramientasPublicas').then(m => ({ default: m.HerramientasPublicas })));
const HerramientasPorCategoria = lazy(() => import('./pages/public/HerramientasPorCategoria').then(m => ({ default: m.HerramientasPorCategoria })));
const IniciarSesion = lazy(() => import('./pages/public/IniciarSesion').then(m => ({ default: m.IniciarSesion })));
const SolicitarAcceso = lazy(() => import('./pages/public/SolicitarAcceso').then(m => ({ default: m.SolicitarAcceso })));
const Privacidad = lazy(() => import('./pages/public/Privacidad').then(m => ({ default: m.Privacidad })));
const Terminos = lazy(() => import('./pages/public/Terminos').then(m => ({ default: m.Terminos })));
const NotFound = lazy(() => import('./pages/public/NotFound').then(m => ({ default: m.NotFound })));

// Páginas Privadas (App - Lazy)
const Dashboard = lazy(() => import('./pages/app/Dashboard').then(m => ({ default: m.Dashboard })));
const ToolsList = lazy(() => import('./pages/app/tools/ToolsList').then(m => ({ default: m.ToolsList })));
const LocusPocusMock = lazy(() => import('./pages/app/tools/LocusPocusMock').then(m => ({ default: m.LocusPocusMock })));
const FarmaGuideMock = lazy(() => import('./pages/app/tools/FarmaGuideMock').then(m => ({ default: m.FarmaGuideMock })));
const Academia = lazy(() => import('./pages/app/academia/Academia').then(m => ({ default: m.Academia })));
const Informacion = lazy(() => import('./pages/app/Informacion').then(m => ({ default: m.Informacion })));
const Gestion = lazy(() => import('./pages/app/Gestion').then(m => ({ default: m.Gestion })));
const Documentos = lazy(() => import('./pages/app/Documentos').then(m => ({ default: m.Documentos })));
const Perfil = lazy(() => import('./pages/app/Perfil').then(m => ({ default: m.Perfil })));

// Páginas de Administración (Lazy)
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })));

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <RoleProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            {/* Rutas Públicas */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/acerca-de" element={<AcercaDe />} />
              <Route path="/herramientas" element={<HerramientasPublicas />} />
              <Route path="/herramientas/:categoryPath" element={<HerramientasPorCategoria />} />
              <Route path="/iniciar-sesion" element={<IniciarSesion />} />
              <Route path="/solicitar-acceso" element={<SolicitarAcceso />} />
              <Route path="/privacidad" element={<Privacidad />} />
              <Route path="/terminos" element={<Terminos />} />
            </Route>

            {/* Rutas Privadas / Aplicación */}
            <Route path="/app" element={<AppLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="herramientas" element={<ToolsList />} />
              <Route path="herramientas/locus-pocus" element={<LocusPocusMock />} />
              <Route path="herramientas/farmaguide" element={<FarmaGuideMock />} />
              <Route path="academia" element={<Academia />} />
              <Route path="informacion" element={<Informacion />} />
              <Route path="gestion" element={<Gestion />} />
              <Route path="documentos" element={<Documentos />} />
              <Route path="perfil" element={<Perfil />} />
            </Route>

            {/* Panel Administrativo (Dentro del layout privado unificado) */}
            <Route path="/admin" element={<AppLayout />}>
              <Route index element={<AdminDashboard />} />
            </Route>

            {/* Ruta 404 (No Encontrado) */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </RoleProvider>
    </ThemeProvider>
  );
};

export default App;
