import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { formatCurrency, getPriceByIngredients, getPriceBySizeIdOrBasePrice } from '@/utils/utils'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { useMemo, useState } from 'react'
import { MenuItemIngredient, MenuItemResponse } from '@/types/menuItem.type'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import Topping from '@/components/Topping'
import { CircleCheck, Ellipsis, Loader2 } from 'lucide-react'
import cartApi from '@/apis/cart.api'
import showToast from '@/utils/toast.utils'
import { CartItem } from '@/types/cart.type'

interface Props {
  cartItem: CartItem
  menuItem: MenuItemResponse
  ingredients: MenuItemIngredient[]
  actionName: string
  classNameActionEle?: string
}

export default function DialogMenuItemUpdate({ cartItem, menuItem, actionName, classNameActionEle }: Props) {
  const queryClient = useQueryClient()
  const [open, setOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<string>(cartItem.size_id != null ? cartItem.size_id.toString() : '')
  const [pickSize, setPickSize] = useState<string>(cartItem.size_id != null ? cartItem.size_id.toString() : '')
  const [selectedIngredients, setSelectedIngredients] = useState<MenuItemIngredient[]>(cartItem.ingredients)
  const [imageScale, setImageScale] = useState(1)

  const updateCartFullMutation = useMutation({
    //prettier-ignor
    mutationFn: (body: { menu_item_id: number; size_id: string; ingredients: MenuItemIngredient[] }) =>
      cartApi.updateCartFull(body)
  })

  const handleClickSize = (sizeName: string, sizeId: string) => {
    setActiveTab(sizeId)
    setPickSize(sizeId)
    if (sizeName.toLowerCase() === 'medium') {
      setImageScale(1.22)
    } else if (sizeName.toLowerCase() === 'large') {
      setImageScale(1.42)
    } else {
      setImageScale(1)
    }
  }

  const handlePickIngredient = (ingredient: MenuItemIngredient) => {
    const isSelected = selectedIngredients.some((selected) => selected.id === ingredient.id)

    const updatedIngredients = isSelected
      ? selectedIngredients.filter((selected) => selected.id !== ingredient.id)
      : [...selectedIngredients, ingredient]

    setSelectedIngredients(updatedIngredients)
  }

  const finalPrice = useMemo(
    () =>
      getPriceBySizeIdOrBasePrice(menuItem, pickSize != null ? pickSize.toString() : null) +
      getPriceByIngredients(selectedIngredients),
    [menuItem, pickSize, selectedIngredients]
  )

  const handleUpdateCartItem = async () => {
    if (!menuItem) return
    console.log({
      menu_item_id: menuItem.id,
      size_id: pickSize,
      ingredients: selectedIngredients
    })
    try {
      const res = await updateCartFullMutation.mutateAsync({
        menu_item_id: menuItem.id,
        size_id: pickSize.toString(),
        ingredients: selectedIngredients
      })
      if (res.data.statusCode === 200) {
        showToast({ message: 'Update cart success', type: 'success', autoClose: 1000, position: 'top-center' })
        queryClient.invalidateQueries({ queryKey: ['cart-items'] })
      }
    } catch (error) {
      console.log(error)
    }
  }

  // console.log({ selectedIngredients })
  return (
    <div>
      {' '}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            className={`${classNameActionEle ? classNameActionEle : 'h-8 min-w-24 text-base text-orange-600 hover:bg-orange-200 bg-orange-100 rounded-full'} `}
          >
            {actionName}
          </Button>
        </DialogTrigger>
        <DialogPortal>
          <DialogOverlay className='fixed inset-0 bg-black/0' />
          <DialogContent hideCloseButton={false} className='sm:max-w-[425px] min-w-[1000px] min-h-[625px]'>
            <DialogHeader>
              <DialogTitle className='text-orange-500'>MenuItem Detail</DialogTitle>
            </DialogHeader>

            <div className='relative flex'>
              <div className='relative flex flex-1 items-center justify-center'>
                <div className='small_circle absolute z-10'>
                  <svg xmlns='http://www.w3.org/2000/svg' width='382' height='382' fill='none' viewBox='0 0 382 382'>
                    <circle
                      cx='191'
                      cy='191'
                      r='190'
                      stroke='#6F6E6F'
                      strokeDasharray='1 6.1'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='0.6'
                    ></circle>
                  </svg>
                </div>
                <div className='big_circle absolute z-10'>
                  <svg xmlns='http://www.w3.org/2000/svg' width='450' height='450' fill='none' viewBox='0 0 450 450'>
                    <circle
                      cx='225'
                      cy='225'
                      r='224'
                      stroke='#6F6E6F'
                      strokeDasharray='2 12.2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='0.8'
                      opacity='0.6'
                    ></circle>
                  </svg>
                </div>
                <div className='absolute flex items-center justify-center z-20'>
                  <img
                    style={{ transform: `scale(${imageScale})` }}
                    className={`w-[340px] mt-[7%] ml-[7%] object-contain transition ease-in-out`}
                    src={menuItem?.image}
                    alt=''
                  />
                </div>
              </div>
              <div className='flex flex-col justify-between'>
                <div className='w-[400px] h-[525px] p-3 bg-slate-50 overflow-y-auto custom-scrollbar'>
                  <div className='space-y-3'>
                    <h1 className='font-bold text-2xl'>{menuItem?.name}</h1>
                    <p className='text-sm'>{menuItem?.description}</p>
                    {menuItem?.menu_item_size.length > 0 && (
                      <div className='flex items-center space-x-1 p-1 h-10 rounded-full bg-gray-100'>
                        {menuItem?.menu_item_size
                          .sort((a, b) => Number(a.size_id) - Number(b.size_id))
                          .map((tab) => (
                            <button
                              key={tab.id}
                              onClick={() => handleClickSize(tab.size.name, tab.size_id.toString())}
                              className={`${
                                activeTab === tab.size_id.toString() ? '' : 'hover:bg-white'
                              } flex-1 relative rounded-full px-3 py-1.5 text-sm font-medium text-white transition focus-visible:outline-2`}
                            >
                              <span className={`relative z-20 inset-0 text-xs text-black`}>{tab.size.name}</span>
                              {activeTab === tab.size_id.toString() && (
                                <motion.span
                                  layoutId='buble'
                                  className='absolute inset-0 bg-white drop-shadow-lg'
                                  style={{ borderRadius: 9999 }}
                                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                />
                              )}
                            </button>
                          ))}
                      </div>
                    )}
                  </div>

                  {menuItem?.menu_item_ingredient.length > 0 && (
                    <div className='mt-10'>
                      <h1 className='text-xl font-semibold'>Add toppings</h1>
                      <div className='grid grid-cols-3 gap-2 mt-4'>
                        {menuItem?.menu_item_ingredient?.length > 0 &&
                          menuItem.menu_item_ingredient.map((ingredient) => (
                            <div
                              key={ingredient.id}
                              onClick={() => handlePickIngredient(ingredient)}
                              className={`cursor-pointer relative transition-all duration-100 ease-linear ${
                                selectedIngredients.some((selected) => selected.id === ingredient.id)
                                  ? 'border border-orange-500 rounded-xl'
                                  : ''
                              }`}
                            >
                              {selectedIngredients.some((selected) => selected.id === ingredient.id) && (
                                <CircleCheck className='absolute top-1 right-1 text-orange-500' />
                              )}
                              <Topping ingredient={ingredient} />
                            </div>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
                <Button
                  disabled={updateCartFullMutation.isPending}
                  onClick={handleUpdateCartItem}
                  className='text-base mx-4 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-600'
                >
                  {updateCartFullMutation.isPending ? (
                    <>
                      <Loader2 className='animate-spin' />
                      Saving <Ellipsis className='self-end' />
                    </>
                  ) : (
                    'Save'
                  )}
                </Button>
              </div>
            </div>
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </div>
  )
}
