import { create } from 'zustand';

type Severity = 'success' | 'error' | 'info' | 'warning';

interface NotificationStore {
  open: boolean;
  message: string;
  severity: Severity;
  showNotification: (message: string, severity?: Severity) => void;
  hideNotification: () => void;
}

export const useNotificationStore = create<NotificationStore>((set) => ({
  open: false,
  message: '',
  severity: 'info',
  showNotification: (message, severity = 'info') => set({ open: true, message, severity }),
  hideNotification: () => set({ open: false }),
}));