import { useEffect, useState, useRef } from 'react'

const useIntersectionObserver = <T extends Element>(options: IntersectionObserverInit = { threshold: 0 }) => {
  const ref = useRef<T>(null)
  const [isInView, setIsInView] = useState<boolean>(false)
  useEffect(() => {
    const currentRef = ref.current
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        setIsInView(false)
      } else {
        setIsInView(true)
      }
    }, options)

    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [ref, options])
  return { ref, isInView }
}

export default useIntersectionObserver
