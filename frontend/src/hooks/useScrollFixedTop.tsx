import { useEffect, useState, useRef } from 'react'
import throttle from 'lodash/throttle'

const useScrollFixedTop = <T extends Element>() => {
  const ref = useRef<T>(null)
  const [isScrollToTop, setIsScrollToTop] = useState(false)

  useEffect(() => {
    const handleScroll = throttle(
      () => {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect()

          if (rect.top <= 0 && !isScrollToTop) {
            setIsScrollToTop(true) // Fix the element to top
          } else if (rect.top > 0 && isScrollToTop) {
            setIsScrollToTop(false) // Unfix the element if it goes back down
          }
        }
      },
      500,
      { trailing: false }
    ) // Throttle the scroll event to run once every 100ms

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isScrollToTop])

  return { ref, isScrollToTop }
}

export default useScrollFixedTop
