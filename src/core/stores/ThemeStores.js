
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { stockageSur } from "./authStores";

export const useUiStore = create(
  persist(
    (set) => ({
      theme: "light",

      setTheme: (theme) =>
        set({
          theme: theme === "dark" ? "dark" : "light",
        }),

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "light" ? "dark" : "light",
        })),
    }),
    {
      name: "theme-storage",
      storage: stockageSur,
    }
  )
);

export default useUiStore;
