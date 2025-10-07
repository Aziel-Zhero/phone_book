
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FormState {
  isUpdateFormActive: boolean;
  toggleForm: () => void;
}

export const useFormStore = create<FormState>()(
  persist(
    (set) => ({
      isUpdateFormActive: false,
      toggleForm: () => set((state) => ({ isUpdateFormActive: !state.isUpdateFormActive })),
    }),
    {
      name: 'form-status-storage', // name of the item in the storage (must be unique)
    }
  )
);
