import { create } from 'zustand'

export const useSearchStore = create((set) => ({
  query: '',
  filters: {
    minPrice: '',
    maxPrice: '',
    platform: '',
    minRating: '',
    sort: 'relevance',
  },

  setQuery: (query) => set({ query }),

  setFilter: (key, value) =>
    set((state) => ({ filters: { ...state.filters, [key]: value } })),

  resetFilters: () =>
    set({
      filters: {
        minPrice: '',
        maxPrice: '',
        platform: '',
        minRating: '',
        sort: 'relevance',
      },
    }),
}))
