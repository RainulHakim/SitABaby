import { createContext, useContext } from "react";
import type { Listing } from "./data";

export interface Store {
  listings: Listing[];
  loading: boolean;
  error: string;
  refresh: () => Promise<void>;
  saved: string[];
  toggleSave: (id: string) => void;
  toast: (message: string) => void;
}

export const StoreContext = createContext<Store>(null!);

export const useStore = () => useContext(StoreContext);
