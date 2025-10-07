
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FormState {
  fourMonthCycleEnabled: boolean;
  manualCampaignEnabled: boolean;
  manualCampaignEndDate: string | null;
  lastUpdateTimestamp: string | null; // For the 4-month cycle
  toggleFourMonthCycle: () => void;
  toggleManualCampaign: () => void;
  setLastUpdateTimestamp: (timestamp: string) => void;
  isFormActive: () => boolean; // A helper function to check if any form should be active
}

export const useFormStore = create<FormState>()(
  persist(
    (set, get) => ({
      fourMonthCycleEnabled: false,
      manualCampaignEnabled: false,
      manualCampaignEndDate: null,
      lastUpdateTimestamp: null,
      
      toggleFourMonthCycle: () => set((state) => ({ fourMonthCycleEnabled: !state.fourMonthCycleEnabled })),
      
      toggleManualCampaign: () => {
        const { manualCampaignEnabled } = get();
        if (!manualCampaignEnabled) {
          // Turning on
          const endDate = new Date();
          endDate.setDate(endDate.getDate() + 7); // Set end date to 7 days from now
          set({ 
            manualCampaignEnabled: true,
            manualCampaignEndDate: endDate.toISOString()
          });
        } else {
          // Turning off
          set({
            manualCampaignEnabled: false,
            manualCampaignEndDate: null
          });
        }
      },

      setLastUpdateTimestamp: (timestamp: string) => set({ lastUpdateTimestamp: timestamp }),
      
      isFormActive: () => {
        const { 
          fourMonthCycleEnabled, 
          manualCampaignEnabled, 
          manualCampaignEndDate, 
          lastUpdateTimestamp 
        } = get();

        // Check manual campaign
        if (manualCampaignEnabled && manualCampaignEndDate) {
          if (new Date() < new Date(manualCampaignEndDate)) {
            return true;
          } else {
            // Campaign expired, auto-turn off
            set({ manualCampaignEnabled: false, manualCampaignEndDate: null });
            return false;
          }
        }

        // Check 4-month cycle
        if (fourMonthCycleEnabled) {
          if (!lastUpdateTimestamp) {
            return true; // Never updated, so it's active
          }
          const fourMonthsAgo = new Date();
          fourMonthsAgo.setMonth(fourMonthsAgo.getMonth() - 4);
          if (new Date(lastUpdateTimestamp) < fourMonthsAgo) {
            return true; // Last update was more than 4 months ago
          }
        }

        return false;
      }
    }),
    {
      name: 'form-status-storage', 
    }
  )
);
