import { create } from 'zustand';
import type { HeritageSite, HeritageObject, SearchFilters } from '@/types';

interface HeritageState {
  sites: HeritageSite[];
  objects: HeritageObject[];

  // Actions
  setSites: (sites: HeritageSite[]) => void;
  setObjects: (objects: HeritageObject[]) => void;

  // Selectors
  featuredSites: () => HeritageSite[];
  siteById: (id: string) => HeritageSite | undefined;
  objectsBySite: (siteId: string) => HeritageObject[];
  objectById: (id: string) => HeritageObject | undefined;
  featuredObjects: () => HeritageObject[];
  searchObjects: (filters: SearchFilters) => HeritageObject[];
}

export const useHeritageStore = create<HeritageState>((set, get) => ({
  sites: [],
  objects: [],

  setSites: (sites) => set({ sites }),
  setObjects: (objects) => set({ objects }),

  featuredSites: () => get().sites.filter((s) => s.featured),

  siteById: (id) => get().sites.find((s) => s.id === id),

  objectsBySite: (siteId) =>
    get()
      .objects.filter((o) => o.siteId === siteId)
      .sort((a, b) => a.displayOrder - b.displayOrder),

  objectById: (id) => get().objects.find((o) => o.id === id),

  featuredObjects: () =>
    get()
      .objects.filter((o) => o.featured)
      .sort((a, b) => a.displayOrder - b.displayOrder),

  searchObjects: ({ siteId, type, featuredOnly, query }) => {
    let results = get().objects;
    if (siteId) results = results.filter((o) => o.siteId === siteId);
    if (type && type !== 'all') results = results.filter((o) => o.type === type);
    if (featuredOnly) results = results.filter((o) => o.featured);
    if (query) {
      const q = query.toLowerCase();
      results = results.filter(
        (o) =>
          o.title.fr.toLowerCase().includes(q) ||
          o.title.en.toLowerCase().includes(q) ||
          o.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    return results.sort((a, b) => a.displayOrder - b.displayOrder);
  },
}));
