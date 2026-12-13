import { toast } from 'vue3-toastify'

export function useAppToast() {
  const success = (message: string, options?: { timeout?: number }) => {
    toast.success(message, { autoClose: options?.timeout ?? 5000 })
  }

  const error = (message: string, options?: { timeout?: number }) => {
    toast.error(message, { autoClose: options?.timeout ?? 8000 })
  }

  const warning = (message: string, options?: { timeout?: number }) => {
    toast.warn(message, { autoClose: options?.timeout ?? 6000 })
  }

  const info = (message: string, options?: { timeout?: number }) => {
    toast.info(message, { autoClose: options?.timeout ?? 5000 })
  }

  const dismiss = (id: number) => {
    toast.dismiss(id)
  }

  return {
    success,
    error,
    warning,
    info,
    dismiss,
  }
}