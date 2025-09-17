import pizzaImg from '/pizza.png'
import { CircleArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router'
import path from '@/constants/path'
import { AppContext } from '@/contexts/app.context'
import { useContext } from 'react'

export default function Hero() {
  const { cartItems } = useContext(AppContext)
  const navigate = useNavigate()

  const handleNavigateCheckout = () => {
    if (cartItems.length > 0) {
      navigate(path.checkout)
    }
  }

  return (
    <section className='container-cus1 grid grid-cols-10 md:mt-4'>
      <div className='col-span-4 py-8 md:py-12'>
        <h1 className='text-4xl font-semibold'>
          Everything
          <br />
          is better
          <br />
          with a&nbsp;
          <span className='text-orange-500'>Pizza</span>
        </h1>
        <p className='my-6 text-gray-500 text-sm'>
          Pizza is the missing piece that makes every day complete, a simple yet delicious joy in life
        </p>
        <div className='flex gap-4 text-sm'>
          <button
            onClick={handleNavigateCheckout}
            className='flex justify-center bg-orange-500 uppercase items-center gap-2 text-white px-4 py-2 rounded-full'
          >
            Order now
            <CircleArrowRight size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>
      <div className='col-span-6 relative hidden md:block'>
        <img className='absolute w-[400px] h-[400px] object-center right-0' src={pizzaImg} alt='pizza' />
      </div>
    </section>
  )
}
