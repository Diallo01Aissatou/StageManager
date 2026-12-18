
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const stockageSur = createJSONStorage(() => ({
  getItem: (cle) => {
    try {
      return localStorage.getItem(cle);
    } catch {
      return null;
    }
  },

  setItem: (cle, valeur) => {
    try {
      localStorage.setItem(cle, valeur);
    } catch {
      // Le stockage est indisponible.
    }
  },

  removeItem: (cle) => {
    try {
      localStorage.removeItem(cle);
    } catch {
      // Rien à faire.
    }
  },
}));

 const useAuthStore = create(
  persist(
     (set) => ({
      isAuthenticated: false,
      user: null,
      token: null,
       hasHydrated: false,

       setHasHydrated: (hasHydrated) => set({ hasHydrated }),

      login: (user, token) =>
        set({
          isAuthenticated: true,
          user,
          token,
        }),

      logout: () =>
        set({
          isAuthenticated: false,
          user: null,
          token: null,
        }),
    }),
    {
      name: "vg-auth",
      storage: stockageSur,

      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        token: state.token,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

export { stockageSur };

export default useAuthStore;
