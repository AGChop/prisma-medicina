import { TOOLS_CONFIG } from '../data/registry';
import { MOCK_CURSOS, MOCK_DOCUMENTOS } from '../data/mockData';
import type { Rol } from '../types';

export interface SearchResult {
  id: string;
  type: 'tool' | 'course' | 'document' | 'general';
  title: string;
  description: string;
  route: string;
  keywords: string[];
  categoryId?: string;
  status: 'active' | 'demo' | 'soon' | 'hidden';
  allowedRoles?: Rol[];
}

export interface SearchFilters {
  type?: 'tool' | 'course' | 'document' | 'general';
  categoryId?: string;
  role?: Rol;
}

export const normalizeText = (text: string): string => {
  if (!text) return '';
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, ""); // Remove accents/tildes
};

export interface ISearchService {
  search(query: string, filters?: SearchFilters): Promise<SearchResult[]>;
}

export class LocalSearchService implements ISearchService {
  async search(query: string, filters?: SearchFilters): Promise<SearchResult[]> {
    const normalizedQuery = normalizeText(query.trim());
    if (!normalizedQuery) return [];

    const results: SearchResult[] = [];

    // 1. Search tools
    for (const tool of TOOLS_CONFIG) {
      if (tool.status === 'hidden') continue;

      if (filters?.role && tool.allowedRoles && !tool.allowedRoles.includes(filters.role)) {
        continue;
      }
      if (filters?.categoryId && tool.categoryId !== filters.categoryId) {
        continue;
      }
      if (filters?.type && filters.type !== 'tool') {
        continue;
      }

      const matchTitle = normalizeText(tool.nombre).includes(normalizedQuery);
      const matchDesc = normalizeText(tool.descripcion).includes(normalizedQuery);
      const matchKeywords = tool.keywords?.some(kw => normalizeText(kw).includes(normalizedQuery)) || false;

      if (matchTitle || matchDesc || matchKeywords) {
        results.push({
          id: tool.id,
          type: 'tool',
          title: tool.nombre,
          description: tool.descripcion,
          route: tool.ruta,
          keywords: tool.keywords || [],
          categoryId: tool.categoryId,
          status: tool.status || 'active',
          allowedRoles: tool.allowedRoles
        });
      }
    }

    // 2. Search courses
    if (!filters?.type || filters.type === 'course') {
      for (const curso of MOCK_CURSOS) {
        const matchTitle = normalizeText(curso.titulo).includes(normalizedQuery);
        const matchDesc = normalizeText(curso.descripcion).includes(normalizedQuery);
        const keywords = ['curso', 'academia', 'estudio', 'posgrado', 'residente'];
        const matchKeywords = keywords.some(kw => normalizeText(kw).includes(normalizedQuery));

        if (matchTitle || matchDesc || matchKeywords) {
          results.push({
            id: curso.id,
            type: 'course',
            title: curso.titulo,
            description: curso.descripcion,
            route: '/app/academia',
            keywords,
            categoryId: 'cat-academia',
            status: 'active'
          });
        }
      }
    }

    // 3. Search documents
    if (!filters?.type || filters.type === 'document') {
      for (const doc of MOCK_DOCUMENTOS) {
        if (filters?.categoryId && filters.categoryId === 'cat-clinica' && doc.categoria !== 'Normativas y Protocolos') {
          continue;
        }

        const matchTitle = normalizeText(doc.nombre).includes(normalizedQuery);
        const matchDesc = normalizeText(doc.descripcion).includes(normalizedQuery);
        const keywords = ['documento', 'archivo', 'pdf', doc.categoria.toLowerCase()];
        const matchKeywords = keywords.some(kw => normalizeText(kw).includes(normalizedQuery));

        if (matchTitle || matchDesc || matchKeywords) {
          results.push({
            id: doc.id,
            type: 'document',
            title: doc.nombre,
            description: doc.descripcion,
            route: '/app/documentos',
            keywords,
            status: 'active'
          });
        }
      }
    }

    return results;
  }
}

export const searchService = new LocalSearchService();

export const resolveView = (searchQuery: string, categoriaFiltrada: string, estadoFiltrado: string): 'categories' | 'tools' => {
  if (searchQuery.trim() !== '' || categoriaFiltrada !== 'todos' || estadoFiltrado !== 'todos') {
    return 'tools';
  }
  return 'categories';
};
