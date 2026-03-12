import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Session, SessionParams, Sport } from "../data/types";

type StoreState = {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  
  // Creation Wizard
  currentParams: Partial<SessionParams>;
  updateParams: (params: Partial<SessionParams>) => void;
  resetParams: (sport?: Sport) => void;
  
  // Generated Session
  activeSession: Session | null;
  setActiveSession: (session: Session | null) => void;
  
  // Favorites
  favorites: Session[];
  saveFavorite: (session: Session) => void;
  removeFavorite: (id: string) => void;
};

const defaultParams: Partial<SessionParams> = {
  players: 15,
  duration: 60,
  objectives: [],
  equipment: [],
  intensity: "Moyenne"
};

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      theme: "dark",
      setTheme: (theme) => set({ theme }),

      currentParams: defaultParams,
      updateParams: (updates) => set((state) => ({ 
        currentParams: { ...state.currentParams, ...updates } 
      })),
      resetParams: (sport) => set({ 
        currentParams: sport ? { ...defaultParams, sport } : defaultParams 
      }),

      activeSession: null,
      setActiveSession: (session) => set({ activeSession: session }),

      favorites: [],
      saveFavorite: (session) => set((state) => ({ 
        favorites: [session, ...state.favorites.filter(f => f.id !== session.id)] 
      })),
      removeFavorite: (id) => set((state) => ({
        favorites: state.favorites.filter((f) => f.id !== id)
      })),
    }),
    {
      name: "coach-ia-storage",
      partialize: (state) => ({ 
        theme: state.theme, 
        favorites: state.favorites 
      }), // only persist theme and favorites
    }
  )
);
