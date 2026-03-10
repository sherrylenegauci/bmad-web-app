import { toast } from "sonner"

type ToastVariant = "success" | "error" | "warning" | "info"

interface ToastAction {
  label: string
  onClick: () => void
}

interface ToastOptions {
  action?: ToastAction
  duration?: number
}

const DEFAULT_DURATIONS: Record<ToastVariant, number> = {
  success: 4000,
  error: 6000,
  warning: 4000,
  info: 4000,
}

function showToast(message: string, variant: ToastVariant = "success", options?: ToastOptions) {
  const duration = options?.duration ?? DEFAULT_DURATIONS[variant]
  const toastOptions = {
    duration,
    ...(options?.action && { action: options.action }),
  }

  switch (variant) {
    case "success":
      toast.success(message, toastOptions)
      break
    case "error":
      toast.error(message, toastOptions)
      break
    case "warning":
      toast.warning(message, toastOptions)
      break
    case "info":
      toast.info(message, toastOptions)
      break
  }
}

export { showToast }
