import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Central state machine for progress + settings (brief §15).
// Persisted to localStorage so a child's progress survives across visits.
export const useStoryStore = create(
  persist(
    (set, get) => ({
      // --- Progress ---
      completedTaleIds: [],
      markCompleted: (taleId) =>
        set((state) => ({
          completedTaleIds: state.completedTaleIds.includes(taleId)
            ? state.completedTaleIds
            : [...state.completedTaleIds, taleId],
        })),
      isCompleted: (taleId) => get().completedTaleIds.includes(taleId),
      visitedCountToday: 0,

      // --- Settings ---
      settings: {
        musicVolume: 0.6,
        ambientVolume: 0.5,
        sfxVolume: 0.7,
        narrationVolume: 1,
        muted: false,
        captionsOn: true,
        reducedMotion: false,
        sequentialMode: false,
        justRead: false,
        language: 'en',
      },
      updateSettings: (partial) =>
        set((state) => ({ settings: { ...state.settings, ...partial } })),

      // --- Session ---
      audioUnlocked: false,
      unlockAudio: () => set({ audioUnlocked: true }),
    }),
    {
      name: 'vikram-betal-progress',
      partialize: (state) => ({
        completedTaleIds: state.completedTaleIds,
        settings: state.settings,
      }),
    }
  )
);
