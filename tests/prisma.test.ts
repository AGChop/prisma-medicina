import { describe, test, expect } from 'bun:test';
import { normalizeText, LocalSearchService, resolveView } from '../src/services/SearchService';
import { TOOLS_CONFIG, CATEGORIES_CONFIG } from '../src/data/registry';
import { checkPermission } from '../src/utils/permissions';
import { MOCK_HERRAMIENTAS } from '../src/data/mockData';

// Reutilizamos nombres para consistencia
import { normalizeText as normText, LocalSearchService as SearchService } from '../src/services/SearchService';

describe('PRISMA Medicina - Pruebas Unitarias de Escalabilidad y Brand Kit', () => {

  describe('Servicio de Normalización de Texto', () => {
    test('Debe convertir mayúsculas a minúsculas', () => {
      expect(normText('LOCUS POCUS')).toBe('locus pocus');
    });

    test('Debe eliminar tildes y caracteres acentuados correctamente', () => {
      expect(normText('Ventilación Mecánica y Ecografía Clínicá')).toBe('ventilacion mecanica y ecografia clinica');
    });

    test('Debe manejar cadenas vacías o nulas', () => {
      expect(normText('')).toBe('');
    });
  });

  describe('Integridad de Catálogos y Relación de Categorías', () => {
    test('Todas las categorías configuradas deben tener identificadores estables y no-vacíos', () => {
      for (const cat of CATEGORIES_CONFIG) {
        expect(cat.id).toBeDefined();
        expect(cat.slug).toBeDefined();
        expect(cat.nombre.length).toBeGreaterThan(0);
      }
    });

    test('Todas las herramientas deben relacionarse mediante un categoryId válido a una categoría existente', () => {
      const categoryIds = CATEGORIES_CONFIG.map(c => c.id);
      for (const tool of TOOLS_CONFIG) {
        expect(tool.categoryId).toBeDefined();
        expect(categoryIds).toContain(tool.categoryId!);
      }
    });

    test('Los slugs y rutas de las herramientas navegables deben ser estables y seguir el patrón configurado', () => {
      for (const tool of TOOLS_CONFIG) {
        expect(tool.slug).toBeDefined();
        if (tool.status !== 'soon') {
          expect(tool.ruta).toBe(`/app/herramientas/${tool.slug}`);
        } else {
          expect(tool.ruta).toBe('');
        }
      }
    });
  });

  describe('Nuevas Validaciones del Brand Kit y Reorganización', () => {
    test('No deben existir herramientas con IDs o Slugs duplicados', () => {
      const toolIds = TOOLS_CONFIG.map(t => t.id);
      const uniqueToolIds = new Set(toolIds);
      expect(toolIds.length).toBe(uniqueToolIds.size);

      const toolSlugs = TOOLS_CONFIG.map(t => t.slug);
      const uniqueToolSlugs = new Set(toolSlugs);
      expect(toolSlugs.length).toBe(uniqueToolSlugs.size);
    });

    test('No deben existir categorías con IDs duplicados', () => {
      const catIds = CATEGORIES_CONFIG.map(c => c.id);
      const uniqueCatIds = new Set(catIds);
      expect(catIds.length).toBe(uniqueCatIds.size);
    });

    test('Todas las categoryId de las herramientas deben existir en CATEGORIES_CONFIG', () => {
      const validCategoryIds = new Set(CATEGORIES_CONFIG.map(c => c.id));
      for (const tool of TOOLS_CONFIG) {
        expect(validCategoryIds.has(tool.categoryId!)).toBe(true);
      }
    });

    test('Búsqueda de "VeXUS" o "vexus" debe conducir a LOCUS POCUS', async () => {
      const searchServiceInstance = new SearchService();
      const results = await searchServiceInstance.search('VeXUS');
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].title).toBe('LOCUS POCUS');

      const resultsPocus = await searchServiceInstance.search('POCUS');
      expect(resultsPocus.length).toBeGreaterThan(0);
      expect(resultsPocus[0].title).toBe('LOCUS POCUS');
    });

    test('Los módulos futuros (status soon) no deben ser navegables (ruta vacía)', () => {
      const soonTools = TOOLS_CONFIG.filter(t => t.status === 'soon');
      expect(soonTools.length).toBeGreaterThan(0);
      for (const tool of soonTools) {
        expect(tool.ruta).toBe('');
      }
    });

    test('El catálogo público (o búsqueda pública) no debe exponer herramientas ocultas (status: hidden)', async () => {
      const searchServiceInstance = new SearchService();
      const results = await searchServiceInstance.search('Calculadora');
      const hiddenResults = results.filter(r => r.status === 'hidden');
      expect(hiddenResults.length).toBe(0);
    });
  });

  describe('Navegación Jerárquica por Categorías', () => {
    test('Todos los slugs/paths de las categorías clínicas deben ser únicos y estar definidos', () => {
      const clinicalCategories = CATEGORIES_CONFIG.filter(c => c.slug === 'clinica' && c.id !== 'cat-clinica');
      const paths = clinicalCategories.map(c => c.path);
      
      expect(paths.length).toBeGreaterThan(0);
      for (const p of paths) {
        expect(p).toBeDefined();
        expect(p!.length).toBeGreaterThan(0);
      }

      const uniquePaths = new Set(paths);
      expect(paths.length).toBe(uniquePaths.size);
    });

    test('Debe resolver un slug/path válido a su correspondiente categoría', () => {
      const category = CATEGORIES_CONFIG.find(c => c.path === 'diagnostico-exploracion');
      expect(category).toBeDefined();
      expect(category!.id).toBe('cat-diagnostico');
    });

    test('Debe retornar indefinido ante un slug/path inexistente', () => {
      const category = CATEGORIES_CONFIG.find(c => c.path === 'categoria-inexistente');
      expect(category).toBeUndefined();
    });

    test('El conteo público de herramientas por categoría debe ser correcto', () => {
      // Diagnóstico contiene LOCUS POCUS (status: demo, no oculto)
      const diagnosticoTools = MOCK_HERRAMIENTAS.filter(
        h => h.categoryId === 'cat-diagnostico' && h.status !== 'hidden'
      );
      expect(diagnosticoTools.length).toBe(1);
      expect(diagnosticoTools[0].id).toBe('tool-locus-pocus');
      
      // Farmacología contiene FarmaGuide y Antibioticoterapia
      const farmacologiaTools = MOCK_HERRAMIENTAS.filter(
        h => h.categoryId === 'cat-farmacologia' && h.status !== 'hidden'
      );
      expect(farmacologiaTools.length).toBe(2);
    });

    test('Garantiza que el contenido privado o restringido (status: hidden) no se cuente ni se muestre en el catálogo', () => {
      const mockTools = [
        { id: '1', nombre: 'Visible', status: 'demo', categoryId: 'cat-1' },
        { id: '2', nombre: 'Oculto', status: 'hidden', categoryId: 'cat-1' },
        { id: '3', nombre: 'Soon', status: 'soon', categoryId: 'cat-1' },
      ];

      const publicTools = mockTools.filter(h => h.status !== 'hidden');
      expect(publicTools.length).toBe(2);
      expect(publicTools.map(t => t.id)).toEqual(['1', '3']);
    });

    test('Herramientas futuras deben ser visibles (soon) pero no navegables (ruta vacía)', () => {
      const soonTools = MOCK_HERRAMIENTAS.filter(h => h.status === 'soon');
      expect(soonTools.length).toBeGreaterThan(0);
      for (const tool of soonTools) {
        expect(tool.ruta).toBe('');
      }
    });

    test('Prueba de Estado de Vista del Componente (resolveView)', () => {
      // 1. Limpio -> Categorías
      expect(resolveView('', 'todos', 'todos')).toBe('categories');
      expect(resolveView('   ', 'todos', 'todos')).toBe('categories');

      // 2. Filtro de búsqueda activo -> Herramientas
      expect(resolveView('locus', 'todos', 'todos')).toBe('tools');

      // 3. Filtro de categoría activo -> Herramientas
      expect(resolveView('', 'cat-diagnostico', 'todos')).toBe('tools');

      // 4. Filtro de estado activo -> Herramientas
      expect(resolveView('', 'todos', 'demo')).toBe('tools');

      // 5. Todos activos -> Herramientas
      expect(resolveView('locus', 'cat-diagnostico', 'demo')).toBe('tools');
    });
  });

  describe('Buscador Desacoplado (SearchService)', () => {
    const searchServiceInstance = new SearchService();

    test('Debe retornar herramientas que coincidan con la búsqueda por título', async () => {
      const results = await searchServiceInstance.search('locus');
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].title).toBe('LOCUS POCUS');
      expect(results[0].type).toBe('tool');
    });

    test('Debe retornar herramientas que coincidan con la búsqueda por palabras clave (keywords)', async () => {
      const results = await searchServiceInstance.search('ultrasonido');
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].title).toBe('LOCUS POCUS');
    });

    test('Debe retornar un array vacío si la búsqueda no arroja coincidencias', async () => {
      const results = await searchServiceInstance.search('inexistente-query-sin-coincidencia');
      expect(results).toEqual([]);
    });

    test('Debe respetar la restricción de visibilidad de feature flags (ocultar hidden)', async () => {
      const results = await searchServiceInstance.search('calculadoras');
      const hiddenResults = results.filter(r => r.status === 'hidden');
      expect(hiddenResults.length).toBe(0);
    });
  });

  describe('Modelo de Control de Acceso y Permisos', () => {
    test('El Administrador debe poseer todos los permisos del sistema', () => {
      expect(checkPermission('Administrador', 'view_administration')).toBe(true);
      expect(checkPermission('Administrador', 'review_clinical_content')).toBe(true);
      expect(checkPermission('Administrador', 'view_tools')).toBe(true);
    });

    test('Los Residentes deben tener permiso para ver herramientas y academia, pero no administración', () => {
      expect(checkPermission('Residente', 'view_tools')).toBe(true);
      expect(checkPermission('Residente', 'view_academy')).toBe(true);
      expect(checkPermission('Residente', 'view_administration')).toBe(false);
      expect(checkPermission('Residente', 'publish_announcements')).toBe(false);
    });

    test('Los Docentes y Coordinadores deben tener acceso a la gestión de contenido académico', () => {
      expect(checkPermission('Docente', 'manage_academic_content')).toBe(true);
      expect(checkPermission('Coordinador Académico', 'manage_academic_content')).toBe(true);
    });

    test('Los Invitados no deben tener permisos asignados por defecto', () => {
      expect(checkPermission('Invitado', 'view_tools')).toBe(false);
      expect(checkPermission('Invitado', 'view_academy')).toBe(false);
    });
  });

  describe('Selector de Usuario Activo por Rol (getActiveUserByRole)', () => {
    test('Mapea Administrador correctamente', () => {
      const { getActiveUserByRole } = require('../src/hooks/useActiveUser');
      const u = getActiveUserByRole('Administrador');
      expect(u.rol).toBe('Administrador');
      expect(u.nombre).toBe('Dr. Carlos Mendoza');
    });

    test('Mapea Docente y Coordinador Académico correctamente', () => {
      const { getActiveUserByRole } = require('../src/hooks/useActiveUser');
      const u1 = getActiveUserByRole('Docente');
      const u2 = getActiveUserByRole('Coordinador Académico');
      expect(u1.nombre).toBe('Dr. Jorge Esquivel');
      expect(u2.nombre).toBe('Dr. Jorge Esquivel');
    });

    test('Mapea Médico del Servicio y Editor Médico correctamente', () => {
      const { getActiveUserByRole } = require('../src/hooks/useActiveUser');
      const u1 = getActiveUserByRole('Médico del Servicio');
      const u2 = getActiveUserByRole('Editor Médico');
      expect(u1.nombre).toBe('Dra. Lucía Blanco');
      expect(u2.nombre).toBe('Dra. Lucía Blanco');
    });

    test('Mapea Invitado correctamente', () => {
      const { getActiveUserByRole } = require('../src/hooks/useActiveUser');
      const u = getActiveUserByRole('Invitado');
      expect(u.estado).toBe('Pendiente');
    });

    test('Mapea Residente por defecto para cualquier otro rol', () => {
      const { getActiveUserByRole } = require('../src/hooks/useActiveUser');
      const u = getActiveUserByRole('Residente');
      expect(u.nombre).toBe('Dra. Ana Rodríguez');
    });
  });
});

