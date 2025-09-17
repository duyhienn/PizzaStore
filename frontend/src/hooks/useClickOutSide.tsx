import { useEffect } from 'react'

function useClickOutside(ref: React.RefObject<HTMLElement>, handler: () => void) {
  useEffect(() => {
    // Hàm kiểm tra khi click bên ngoài
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        handler()
      }
    }

    // Gắn sự kiện mousedown khi component mount
    document.addEventListener('mousedown', handleClickOutside)

    // Clean up khi component unmount hoặc ref thay đổi
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [ref, handler]) // Hook chạy lại khi ref hoặc handler thay đổi
}

export default useClickOutside
