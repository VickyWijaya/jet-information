import { create } from "zustand";

export const useCompareStore = create((set) => ({
  jet1: null,
  jet2: null,

  setJet1: (jet) => set({ jet1: jet }),
  setJet2: (jet) => set({ jet2: jet }),
}));