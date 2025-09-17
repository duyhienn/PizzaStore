import { AnimatePresence, motion } from 'framer-motion'
import QuantityController from '@/components/QuantityController'
import { formatCurrency, getSizeNameBySizeId, getPriceByEachCartItem } from '@/utils/utils'
import { ChevronRight, X } from 'lucide-react'
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import useIntersectionObserver from '@/hooks/useIntersectionObserver'
import { Button } from '@/components/ui/button'
import useClickOutside from '@/hooks/useClickOutSide'
import { useNavigate } from 'react-router'
import type { CartItem } from '@/types/cart.type'
import cartApi from '@/apis/cart.api'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import debounce from 'lodash/debounce'
import DialogMenuItemUpdate from '@/components/DialogMenuItemUpdate'
import CollapsibleIngredient from '@/components/CollapsibleIngredient'
import path from '@/constants/path'
import { AppContext } from '@/contexts/app.context'
import menuItemApi from '@/apis/menu.api'

interface CartProps {
  cartData: CartItem[]
}

export default function Cart({ cartData }: CartProps) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const { cartItems: cart, setCartItems: setCart } = useContext(AppContext)
  // const [cart, setCart] = useState<CartItem[]>(cartData)
  const [isOpenDipping, setIsOpenDipping] = useState(false)
  const { ref: detailPriceRef, isInView } = useIntersectionObserver<HTMLDivElement>({ threshold: 0 })
  const modalDippingRef = useRef<HTMLDivElement>(null)
  useClickOutside(modalDippingRef, () => setIsOpenDipping(false))

  const { data: menuItemsData } = useQuery({
    queryKey: ['menuItems'],
    queryFn: () => menuItemApi.getAllMenuItem()
  })

  const updateQuantityCartMutation = useMutation({
    mutationFn: (body: { menu_item_id: number; quantity: number }) => cartApi.updateQuantityCart(body)
  })

  const removeCartMutation = useMutation({
    mutationFn: (id: string | number) => cartApi.removeCart(id)
  })

  const isAnyItemIsUnavailable = useMemo(() => cart.some((item) => !item.menu_item.is_active), [cart])

  useEffect(() => {
    // make sure update cart when cartData change
    setCart(cart)
  }, [cart])

  const totalPriceCart = cart.reduce((total, item) => total + getPriceByEachCartItem(item) * item.quantity, 0)

  const handleQuantity = async (value: number, cartItem: CartItem) => {
    // check if the quantity is the same as the previous quantity
    const previousQuantity = cartData.find((item) => item.menu_item_id === cartItem.menu_item_id)?.quantity
    if (previousQuantity === value) return

    const newCart = cart.map((item) =>
      item.menu_item_id === cartItem.menu_item_id ? { ...item, quantity: value } : item
    )
    setCart(newCart)
    debouncedHandleQuantity(value, cartItem)
  }
  const handleTypeQuantity = async (value: number, cartItem: CartItem) => {
    if (value === cartItem.quantity) return
    const newCart = cart.map((item) =>
      item.menu_item_id === cartItem.menu_item_id ? { ...item, quantity: value } : item
    )
    setCart(newCart)
  }

  const debouncedHandleQuantity = useCallback(
    debounce(async (value: number, cartItem: CartItem) => {
      try {
        const res = await updateQuantityCartMutation.mutateAsync({
          menu_item_id: cartItem.menu_item_id,
          quantity: value
        })
        if (res.data.statusCode === 200) {
          queryClient.invalidateQueries({ queryKey: ['cart-items'] })
        }
      } catch (error) {
        console.log(error)
      }
    }, 1000),
    []
  )

  const handleRemoveCartItem = async (cartItem: CartItem) => {
    const newCart = cart.filter((item) => item.id !== cartItem.id)
    setCart(newCart)
    try {
      const res = await removeCartMutation.mutateAsync(cartItem.id)
      if (res.data.statusCode === 200) {
        queryClient.invalidateQueries({ queryKey: ['cart-items'] })
      }
    } catch (error) {
      console.log(error)
    }
  }

  const hanldeCheckout = () => {
    if (cart.length > 0) {
      navigate(path.checkout)
    }
  }

  return (
    <div className='relative flex flex-col bg-gray-100 rounded-lg h-full'>
      <div className='flex flex-col h-full'>
        <h2 className='text-lg font-semibold text-gray-700 p-3'>
          {cart.length} item at the price of {formatCurrency(totalPriceCart)}
        </h2>
        <div className='list_render bg-white'>
          {cart.map((cartItem, index) => {
            const isActive = cartItem.menu_item.is_active
            const itemDisabledClass = isActive ? '' : 'opacity-50'
            const itemDisabledClassWithEvent = isActive ? '' : 'pointer-events-none opacity-50'
            return (
              <div className={`flex flex-col mb-2 py-3 bg-white`} key={index}>
                <div className='relative flex items-center justify-between p-3'>
                  <img
                    src={cartItem.menu_item.image}
                    alt='Pizza 4 Cheese'
                    width={60}
                    height={60}
                    className={`rounded-full ${itemDisabledClassWithEvent}`}
                  />
                  <div className={`ml-4 flex-grow space-y-1 ${itemDisabledClassWithEvent}`}>
                    <h3 className='font-semibold'>{cartItem.menu_item.name}</h3>
                    {getSizeNameBySizeId(
                      cartItem.menu_item,
                      cartItem.size_id != null ? cartItem.size_id.toString() : null
                    ) !== '' && (
                      <p className='text-sm'>
                        Size: {getSizeNameBySizeId(cartItem.menu_item, cartItem.size_id.toString())}
                      </p>
                    )}
                    <p className='text-sm text-gray-500'>{cartItem.menu_item.description}</p>
                  </div>

                  <div
                    className={`flex items-center justify-center absolute top-0 right-3 w-7 h-7 cursor-pointer
                    bg-white hover:bg-orange-200 rounded-md transition-colors`}
                  >
                    <X className='w-5 h-5' onClick={() => handleRemoveCartItem(cartItem)} />
                  </div>
                </div>
                {cartItem.menu_item.category.name === 'Pizza' && (
                  <div className={`pl-[88px] ${itemDisabledClassWithEvent}`}>
                    <CollapsibleIngredient menuItemIngredients={cartItem.ingredients} />
                  </div>
                )}
                <div className='flex flex-col mt-4 p-3 border-b'>
                  <div className='flex justify-between items-center'>
                    <span className={`text-md font-semibold ${itemDisabledClass}`}>
                      {formatCurrency(getPriceByEachCartItem(cartItem) * cartItem.quantity)}
                    </span>
                    <div className='flex items-center justify-between gap-x-2'>
                      {/* Vô hiệu hóa các phần tử khác khi is_active là false */}
                      <DialogMenuItemUpdate
                        cartItem={cartItem}
                        menuItem={cartItem.menu_item}
                        ingredients={cartItem.ingredients}
                        actionName='Change'
                        classNameActionEle={`text-sm rounded-sm bg-orange-500 hover:bg-orange-600 h-8 px-3 ${itemDisabledClassWithEvent}`}
                      />
                      <QuantityController
                        max={9999999}
                        value={cartItem.quantity}
                        onIncrease={(value) => handleQuantity(value, cartItem)}
                        onDecrease={(value) => handleQuantity(value, cartItem)}
                        onType={(value) => handleTypeQuantity(value, cartItem)}
                        onFocusOut={(value) => handleQuantity(value, cartItem)}
                        classNameWrapper={`flex items-center ${itemDisabledClassWithEvent}`}
                      />
                    </div>
                  </div>
                  {!isActive && <div className='text-sm text-gray-900'>This item is currently unavailable</div>}
                </div>
              </div>
            )
          })}

          {cart.length === 0 && (
            <div className='text-center'>
              <div className='text-center'>
                <img src='/no-product.png' alt='no purchase' className='h-24 w-24 mx-auto' />
              </div>
              <div className='font-bold text-gray-400 mt-5'>Your cart is empty</div>
            </div>
          )}
        </div>

        {/* Dipping sauce part */}
        {/* <div className='p-3 bg-gray-50'>
          <h3 className='font-semibold mb-2'>You might also enjoy</h3>
          <div className='grid grid-cols-3 gap-x-16 mt-4'>
            <div
              className='flex flex-col items-center bg-white rounded-xl shadow-md cursor-pointer'
              onClick={() => setIsOpenDipping(true)}
            >
              <img className='w-[88px] h-[88px] mt-3' src='./dippingsauce.png' alt='dipping sauce' />
              <span className='text-sm mt-3 font-semibold'>Dipping sauce</span>
            </div>
          </div>
          <div
            ref={modalDippingRef}
            className={`fixed z-50 bottom-0 right-0 bg-background shadow-[0_-10px_20px_-5px_rgba(0,0,0,0.1)] 
              rounded-t-xl transition-transform duration-300 ease-in-out transform ${isOpenDipping ? 'translate-y-0' : 'translate-y-full'}
            `}
          >
            <div className='p-4 max-w-[500px] w-[500px]'>
              <div className='flex justify-between items-center mb-4'>
                <h2 className='text-xl font-bold'>Dipping sauces</h2>
                <Button
                  className='hover:bg-orange-100'
                  variant='ghost'
                  size='icon'
                  onClick={() => setIsOpenDipping(false)}
                >
                  <X className='h-6 w-6 text-orange-500' />
                </Button>
              </div>

              <div className='space-y-4'>
                {menuItemsData?.data.data
                  .filter((item) => item.is_active && item.category.name === 'Sauces')
                  .map((item) => (
                    <div key={item.id} className='flex items-center justify-between'>
                      <div className='flex items-center space-x-3'>
                        <img src={item.image} alt={item.name} width={60} height={60} className='rounded-full' />
                        <span>{item.name}</span>
                      </div>
                      <QuantityController />
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div> */}
        {/* Final price part */}
        <div ref={detailPriceRef} className='Final_price mt-auto bg-white p-3 relative'>
          <div className='space-y-2 mb-4 text-sm'>
            <div className='flex justify-between'>
              <span>{cart.length} item(s)</span>
              <span>{formatCurrency(totalPriceCart)}</span>
            </div>
            {/* <div className='flex justify-between text-sm'>
              <span>Delivery</span>
              <span>For free</span>
            </div> */}
          </div>
          <div className='flex justify-between font-semibold mb-4'>
            <span>Total</span>
            <span>{formatCurrency(totalPriceCart)}</span>
          </div>
          <div className='bg-white w-full'>
            {cart.length > 0 && (
              <button
                onClick={() => hanldeCheckout()}
                className={`relative flex items-center justify-center w-full 
                  bg-orange-500 text-white py-3 rounded-lg font-semibold 
                  ${isAnyItemIsUnavailable ? 'opacity-50 pointer-events-none' : ''}`}
              >
                Checkout <ChevronRight className='absolute right-2 top-1/2 -translate-y-1/2' color='#ffffff' />
              </button>
            )}
            <AnimatePresence>
              {!isInView && (
                <motion.div
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 100, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className='fixed w-[500px] bottom-0 right-0 p-4 flex items-center justify-between gap-x-4 bg-white shadow-[0_-6px_10px_-4px_rgba(0,0,0,0.1)]'
                >
                  <span className='text-lg font-semibold text-orange-500'>{formatCurrency(totalPriceCart)}</span>
                  <button
                    onClick={() => hanldeCheckout()}
                    className={`relative w-full bg-orange-500 text-white py-3 rounded-lg font-semibold 
                      ${isAnyItemIsUnavailable ? 'opacity-50 pointer-events-none' : ''}`}
                  >
                    Checkout <ChevronRight className='absolute right-2 top-1/2 -translate-y-1/2' color='#ffffff' />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
