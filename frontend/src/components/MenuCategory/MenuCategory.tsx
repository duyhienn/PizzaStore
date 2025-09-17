import useIntersectionObserver from '@/hooks/useIntersectionObserver'
import { LayoutGrid } from 'lucide-react'
import { forwardRef, HTMLAttributes, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
const categories = [
  {
    name: 'Pizza 🍕'
  },
  {
    name: 'Pasta 🍝'
  },
  {
    name: 'Rolls 🌯'
  },
  {
    name: 'Desserts 🍰'
  },
  {
    name: 'Drinks 🥤'
  },
  {
    name: 'Sauces 🥫'
  }
]

interface Props extends HTMLAttributes<HTMLDivElement> {
  isScrollToTop?: boolean
}

const MenuCategory = ({ isScrollToTop }: Props) => {
  const categoryRef = useRef<HTMLDivElement>(null)
  const [isSticky, setIsSticky] = useState<boolean>(false)

  useEffect(() => {
    const handleScroll = () => {
      if (categoryRef.current) {
        const offsetTop = categoryRef.current.getBoundingClientRect().top
        if (offsetTop <= 68) {
          setIsSticky(true)
        } else {
          setIsSticky(false)
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [categoryRef])

  return (
    <div
      ref={categoryRef}
      className={`transition ${isSticky ? 'sticky top-[68px] w-full border-t shadow-md bg-white z-50' : 'w-full border-t-0 shadow-none bg-transparent'}`}
    >
      <div className='container-cus1 flex items-center justify-start'>
        <AnimatePresence>
          {isSticky && (
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <LayoutGrid
                className={`text-orange-500 ${
                  isSticky ? 'translate-x-0 opacity-100' : 'opacity-0 invisible -translate-x-full'
                } transition-transform duration-300 ease-in-out`}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div
          className={`relative flex items-center ${isSticky ? 'translate-x-0 left-2' : 'translate-x-[-30px] left-6'} transition-transform duration-200 ease-linear`}
        >
          {categories.map((category) => (
            <div
              key={category.name} // Đảm bảo mỗi phần tử có key duy nhất
            >
              <h2 className='px-2 py-3 text-sm font-medium transition-transform'>{category.name}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MenuCategory
