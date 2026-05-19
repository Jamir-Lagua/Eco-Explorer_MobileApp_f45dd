import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface UserState {
  xp: number;
  level: number;
  streak: number;
  completedLessons: string[];
  tutorRequestCount: number;
  lastRequestDate: string | null;
  isMuted: boolean;
  addXp: (amount: number) => void;
  completeLesson: (lessonId: string) => void;
  incrementStreak: () => void;
  incrementRequestCount: () => void;
  toggleMute: () => void;
  resetProgress: () => void;
  setAll: (data: Partial<Omit<UserState, 'addXp' | 'completeLesson' | 'incrementStreak' | 'resetProgress' | 'setAll' | 'incrementRequestCount' | 'toggleMute'>>) => void;
}

export const useStore = create<UserState>()(
  persist(
    (set) => ({
      xp: 0,
      level: 1,
      streak: 0,
      completedLessons: [],
      tutorRequestCount: 0,
      lastRequestDate: null,
      isMuted: false,
// ... rest of state
      toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
// ... rest of actions

      addXp: (amount) =>
        set((state) => {
          const newXp = state.xp + amount;
          const nextLevelXp = state.level * 100; // Simple leveling logic
          if (newXp >= nextLevelXp) {
            return { xp: newXp - nextLevelXp, level: state.level + 1 };
          }
          return { xp: newXp };
        }),

      completeLesson: (lessonId) =>
        set((state) => {
          if (!state.completedLessons.includes(lessonId)) {
            return { completedLessons: [...state.completedLessons, lessonId] };
          }
          return state;
        }),

      incrementStreak: () =>
        set((state) => ({ streak: state.streak + 1 })),

      incrementRequestCount: () =>
        set((state) => {
          const today = new Date().toDateString();
          if (state.lastRequestDate !== today) {
            return { tutorRequestCount: 1, lastRequestDate: today };
          }
          return { tutorRequestCount: state.tutorRequestCount + 1 };
        }),

      resetProgress: () =>
        set({
          xp: 0,
          level: 1,
          streak: 0,
          completedLessons: [],
          tutorRequestCount: 0,
          lastRequestDate: null,
        }),

      setAll: (data) => set((state) => ({ ...state, ...data })),
    }),
    {
      name: 'eco-explorer-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
