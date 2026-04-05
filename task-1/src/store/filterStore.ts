import { create } from "zustand";

export type StopsFilter = 0 | 1 | 2;

export interface FilterState {
  selectedStops: StopsFilter[];
  selectedAirlines: string[];
  baggageOnly: boolean;
  searchQuery: string;

  toggleStop: (stop: StopsFilter) => void;
  toggleAirline: (airline: string) => void;
  toggleBaggageOnly: () => void;
  setSearchQuery: (q: string) => void;
  resetFilters: () => void;
  hasActiveFilters: () => boolean;
}

const initialState = {
  selectedStops: [] as StopsFilter[],
  selectedAirlines: [] as string[],
  baggageOnly: false,
  searchQuery: "",
};

export const useFilterStore = create<FilterState>((set, get) => ({
  ...initialState,

  toggleStop: (stop) =>
    set((state) => ({
      selectedStops: state.selectedStops.includes(stop)
        ? state.selectedStops.filter((s) => s !== stop)
        : [...state.selectedStops, stop],
    })),

  toggleAirline: (airline) =>
    set((state) => ({
      selectedAirlines: state.selectedAirlines.includes(airline)
        ? state.selectedAirlines.filter((a) => a !== airline)
        : [...state.selectedAirlines, airline],
    })),

  toggleBaggageOnly: () =>
    set((state) => ({ baggageOnly: !state.baggageOnly })),

  setSearchQuery: (q) => set({ searchQuery: q }),

  resetFilters: () => set(initialState),

  hasActiveFilters: () => {
    const { selectedStops, selectedAirlines, baggageOnly } = get();
    return (
      selectedStops.length > 0 || selectedAirlines.length > 0 || baggageOnly
    );
  },
}));
