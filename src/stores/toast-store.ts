import { create } from "zustand"

interface ToastState {
  message: string | null
  onUndo: (() => void) | null
  showToast: (message: string, onUndo?: () => void) => void
  dismissToast: () => void
}

export const useToastStore = create<ToastState>((set) => ({
  message: null,
  onUndo: null,
  showToast: (message, onUndo) =>
    set({ message, onUndo: onUndo ?? null }),
  dismissToast: () => set({ message: null, onUndo: null }),
}))
