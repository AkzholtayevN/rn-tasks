import { create } from "zustand";
import { Carriage, Seat, getMockCarriage } from "../data/mockWagon";

const MAX_SEATS = 4;

interface WagonState {
  carriage: Carriage;
  selectedSeatIds: string[];
  totalPrice: number;

  // Actions
  toggleSeat: (seatId: string) => boolean;
  clearSelection: () => void;

  // Derived
  getSelectedSeats: () => Seat[];
  isSelected: (seatId: string) => boolean;
  canSelect: () => boolean;
}

export const useWagonStore = create<WagonState>((set, get) => {
  const carriage = getMockCarriage();

  function calcTotalPrice(selectedIds: string[], c: Carriage): number {
    return selectedIds.reduce((sum, id) => {
      const seat = c.seats.find((s) => s.id === id);
      return seat ? sum + c.priceByType[seat.type] : sum;
    }, 0);
  }

  return {
    carriage,
    selectedSeatIds: [],
    totalPrice: 0,

    toggleSeat: (seatId) => {
      const state = get();
      const seat = state.carriage.seats.find((s) => s.id === seatId);
      if (!seat || seat.status === "taken") return false;

      const alreadySelected = state.selectedSeatIds.includes(seatId);

      if (!alreadySelected && state.selectedSeatIds.length >= MAX_SEATS) {
        return false; // limit reached
      }

      const newIds = alreadySelected
        ? state.selectedSeatIds.filter((id) => id !== seatId)
        : [...state.selectedSeatIds, seatId];

      set({
        selectedSeatIds: newIds,
        totalPrice: calcTotalPrice(newIds, state.carriage),
      });
      return true;
    },

    clearSelection: () => set({ selectedSeatIds: [], totalPrice: 0 }),

    getSelectedSeats: () => {
      const { carriage, selectedSeatIds } = get();
      return carriage.seats.filter((s) => selectedSeatIds.includes(s.id));
    },

    isSelected: (seatId) => get().selectedSeatIds.includes(seatId),

    canSelect: () => get().selectedSeatIds.length < MAX_SEATS,
  };
});
