import { toast } from 'react-toastify'
import { Slide } from 'react-toastify'
import { ReactNode } from 'react'
import { CircleAlert, CircleCheck, TriangleAlert } from 'lucide-react'
import { ToastIcon } from 'node_modules/react-toastify/dist/types'
type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'

type ToastType = 'error' | 'warning' | 'success'

interface ShowToastOptions {
  message: string
  position?: ToastPosition
  autoClose?: number
  type: ToastType
  icon?: ReactNode
}

const getDefaultIcon = (type: ToastType) => {
  switch (type) {
    case 'error':
      return <CircleAlert color='#f43f5e' />
    case 'warning':
      return <TriangleAlert color='#fb923c' />
    case 'success':
      return <CircleCheck color='#22ce27' />
    default:
      return null
  }
}

const showToast = ({
  message,
  position = 'top-center',
  autoClose = 2000,
  type,
  icon = null
}: ShowToastOptions): void => {
  const toastIcon = icon || getDefaultIcon(type)

  switch (type) {
    case 'error':
      toast.error(message, {
        position,
        autoClose,
        hideProgressBar: false,
        transition: Slide,
        closeButton: false,
        bodyClassName: 'text-center',
        icon: toastIcon as ToastIcon
      })
      break
    case 'warning':
      toast.warn(message, {
        position,
        autoClose,
        hideProgressBar: false,
        transition: Slide,
        closeButton: false,
        bodyClassName: 'text-center',
        icon: toastIcon as ToastIcon
      })
      break
    case 'success':
      toast.success(message, {
        position,
        autoClose,
        hideProgressBar: false,
        transition: Slide,
        closeButton: false,
        bodyClassName: 'text-center',
        icon: toastIcon as ToastIcon
      })
      break
    default:
      break
  }
}

export default showToast
