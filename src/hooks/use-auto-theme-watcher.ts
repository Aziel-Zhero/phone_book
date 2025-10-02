
'use client';

import { useEffect } from "react";
import { useTheme } from "@/contexts/ThemeContext";

export function useAutoThemeWatcher() {
  const { resetTheme } = useTheme();

  useEffect(() => {
    // Check for document to ensure this only runs on the client
    if (typeof document === 'undefined') {
      return;
    }

    const scheduleNextCheck = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 1, 0); // 00:00:01 of the next day

      const msUntilMidnight = tomorrow.getTime() - now.getTime();

      const timeoutId = setTimeout(() => {
        resetTheme();
        scheduleNextCheck(); // Reschedule for the next day
      }, msUntilMidnight);

      return timeoutId;
    };

    // Apply the correct theme on initial client-side mount
    resetTheme();

    // Schedule the first check for the next midnight
    const timeoutId = scheduleNextCheck();

    // Clean up the timeout when the component is unmounted
    return () => clearTimeout(timeoutId);
  }, [resetTheme]);
}
