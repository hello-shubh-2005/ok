import { create } from 'zustand';

export const useInterviewStore = create((set, get) => ({
  interviews: [],
  currentInterview: null,
  isLoading: false,
  error: null,

  // Set interviews
  setInterviews: (interviews) => set({ interviews }),

  // Set current interview
  setCurrentInterview: (interview) => set({ currentInterview: interview }),

  // Add interview
  addInterview: (interview) =>
    set((state) => ({
      interviews: [interview, ...state.interviews],
    })),

  // Update interview
  updateInterview: (id, updates) =>
    set((state) => ({
      interviews: state.interviews.map((i) =>
        i._id === id ? { ...i, ...updates } : i
      ),
      currentInterview:
        state.currentInterview?._id === id
          ? { ...state.currentInterview, ...updates }
          : state.currentInterview,
    })),

  // Set loading
  setIsLoading: (isLoading) => set({ isLoading }),

  // Set error
  setError: (error) => set({ error }),
}));

export default useInterviewStore;