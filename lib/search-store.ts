import { create } from "zustand";

type SearchState = {
  input: string;
  query: string;
  minPrice: string;
  maxPrice: string;
  sort: string;
  category: string;
  set: (values: Partial<Omit<SearchState, "set">>) => void;
};

// Kept in memory so results and filters survive opening a product and going back.
export const useSearchStore = create<SearchState>()((set) => ({
  input: "",
  query: "",
  minPrice: "",
  maxPrice: "",
  sort: "relevance",
  category: "All",
  set: (values) => set(values),
}));
