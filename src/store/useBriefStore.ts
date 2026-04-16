import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FullBriefData } from '../lib/validations/brief';

interface BriefState {
  data: Partial<FullBriefData>;
  currentStep: number;
  updateData: (stepData: Partial<FullBriefData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: number) => void;
  reset: () => void;
}

export const useBriefStore = create<BriefState>()(
  persist(
    (set) => ({
      data: {
        experience: [{ company: '', role: '', startDate: '', endDate: '', currentJob: false, description: '' }],
        education: [{ institution: '', degree: '', year: '', gpa: '' }],
        skills: [],
        languages: [],
      },
      currentStep: 1,
      updateData: (stepData) => set((state) => ({ data: { ...state.data, ...stepData } })),
      nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 8) })),
      prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),
      setStep: (step: number) => set({ currentStep: step }),
      reset: () => set({ 
        data: {
          experience: [{ company: '', role: '', startDate: '', endDate: '', currentJob: false, description: '' }],
          education: [{ institution: '', degree: '', year: '', gpa: '' }],
          skills: [],
          languages: [],
        }, 
        currentStep: 1 
      }),
    }),
    {
      name: 'brief-storage', // key in localStorage
    }
  )
);
