import { Button } from '@/components/ui/button'
import { useMemo, useState } from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { useMutation, useQuery } from '@tanstack/react-query'
import cartApi from '@/apis/cart.api'
import { formatCurrency, getPriceByEachCartItem, getSizeNameBySizeId } from '@/utils/utils'
import { Separator } from '@/components/ui/separator'
import StripeIcon from '@/assets/stripe-icon'
import { CircleCheck, Truck } from 'lucide-react'
import * as yup from 'yup'
import path from '@/constants/path'
import { useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import paymentApi from '@/apis/payment.api'
import { AnimatePresence, motion } from 'framer-motion'

const schema = yup.object().shape({
  fullName: yup.string().required('Full name is required'),
  phoneNumber: yup
    .string()
    .required('Phone number is required')
    .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits'),
  shipping_address: yup.string().required('Delivery address is required'),
  message: yup.string().optional()
})

export type CheckoutFormValues = yup.InferType<typeof schema>
export default function Checkout() {
  const navigate = useNavigate()
  const [selectedMethod, setSelectedMethod] = useState('stripe')

  const form = useForm<CheckoutFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      fullName: '',
      phoneNumber: '',
      shipping_address: '',
      message: ''
    }
  })

  const createCheckoutCodMutation = useMutation({
    mutationFn: (body: {
      name: string
      phone: string
      shipping_address: string
      total_amount: number
      message?: string
    }) => paymentApi.createCheckoutCOD(body)
  })

  const { data: cartData } = useQuery({ queryKey: ['cart-items'], queryFn: () => cartApi.getCart() })
  const cartItems = useMemo(() => cartData?.data.data ?? [], [cartData])

  const totalPriceCart = useMemo(
    () => cartItems.reduce((total, item) => total + getPriceByEachCartItem(item) * item.quantity, 0),
    [cartItems]
  )

  const onSubmit = async (data: CheckoutFormValues) => {
    if (selectedMethod === 'cod') {
      try {
        const res = await createCheckoutCodMutation.mutateAsync({
          name: data.fullName,
          phone: data.phoneNumber,
          shipping_address: data.shipping_address,
          message: data.message,
          total_amount: totalPriceCart
        })

        if (res.data.statusCode === 200) {
          console.log(res.data.data)
          console.log(res.data.data?.id)
          navigate(path.checkoutCOD, { state: { order_id: res.data.data.id } })
        }
      } catch (error) {
        console.log(error)
      }
    }
  }

  const handleNavigateForm = () => {
    if (selectedMethod === 'stripe') {
      navigate(path.checkoutStripe)
    } else {
      form.handleSubmit(onSubmit)()
    }
  }
  return (
    <div className='container-cus1 bg-white mt-12 min-h-[900px]'>
      <div className='space-y-6'>
        <AnimatePresence mode='popLayout'>
          {selectedMethod === 'cod' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'linear' }}
            >
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4 mb-10'>
                  <div className='grid grid-cols-2 gap-4'>
                    <FormField
                      control={form.control}
                      name='fullName'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder='Enter your full name' className='focus-visible:ring-0' />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name='phoneNumber'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder='Enter your phone number' className='focus-visible:ring-0' />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name='shipping_address'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Delivery Address</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder='Enter your delivery address'
                            className='focus-visible:ring-0'
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name='message'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message for Store</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder='Please leave a message...' className='focus-visible:ring-0' />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </form>
              </Form>
            </motion.div>
          )}
        </AnimatePresence>

        <div className='flex justify-between text-sm text-muted-foreground'>
          <div>Products Ordered</div>
          <div className='grid grid-cols-3 gap-4 text-right w-[300px]'>
            <div>Unit Price</div>
            <div>Amount</div>
            <div>Item Subtotal</div>
          </div>
        </div>
        <Separator />
        <div className='space-y-6'>
          {cartItems.map((item, index) => (
            <div key={index} className='space-y-4'>
              <div className='flex justify-between'>
                <div className='flex gap-4'>
                  <img src={item?.menu_item?.image} alt='Product' width={80} height={80} className='rounded-md' />
                  <div className='space-y-1'>
                    <div className='text-sm'>{item.menu_item.name}</div>
                    <div className='text-sm text-muted-foreground'>
                      {getSizeNameBySizeId(item.menu_item, item?.size_id?.toString()) !== '' && (
                        <p className='text-sm'>
                          Size: {getSizeNameBySizeId(item.menu_item, item?.size_id?.toString())}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                <div className='grid grid-cols-3 gap-4 text-right w-[300px]'>
                  <div>{formatCurrency(item.menu_item.price)}</div>
                  <div>{item.quantity}</div>
                  <div>{formatCurrency(getPriceByEachCartItem(item) * item.quantity)}</div>
                </div>
              </div>
              <Separator />
            </div>
          ))}
        </div>

        <div className='flex justify-between pt-4'>
          <div className='flex-1'>
            <div className='h-full flex flex-col items-end justify-around'>
              <div className='text-sm text-muted-foreground'>Order Total ({cartItems.length} Items):</div>
              <div className='text-2xl font-bold text-orange-500'>{formatCurrency(totalPriceCart)}</div>
            </div>
          </div>
        </div>

        <Separator />

        <div className='flex items-center justify-end mt-6'>
          <div className=''>
            <div className='flex items-center gap-x-4 justify-between w-full max-w-md'>
              <div
                onClick={() => {
                  setSelectedMethod('stripe')
                  console.log('Stripe')
                }}
                className={`relative w-24 h-10 flex items-center justify-evenly border-2 rounded-md p-2 cursor-pointer transition-all duration-300 ${
                  selectedMethod === 'stripe' ? 'border-[#6772e5]' : 'border-gray-300'
                }`}
              >
                {selectedMethod === 'stripe' && (
                  <div className='absolute -top-2 -right-2 size-5 bg-[#6772e5] rounded-full flex items-center justify-center'>
                    <CircleCheck strokeWidth={1} color='white' />
                  </div>
                )}
                <span className={`text-base ${selectedMethod === 'stripe' ? 'text-[#6772e5]' : 'text-gray-500'}`}>
                  Stripe
                </span>
                <StripeIcon className='size-5' />
              </div>

              <div
                onClick={() => {
                  setSelectedMethod('cod')
                }}
                className={`relative w-24 h-10 flex items-center justify-evenly border-2 rounded-md p-2 cursor-pointer transition-all duration-300 ${
                  selectedMethod === 'cod' ? 'border-orange-500' : 'border-gray-300'
                }`}
              >
                {selectedMethod === 'cod' && (
                  <div className='absolute -top-2 -right-2 size-5 bg-orange-500 border-orange-500 rounded-full flex items-center justify-center'>
                    <CircleCheck strokeWidth={1} color='white' />
                  </div>
                )}
                <span className={`text-base ${selectedMethod === 'cod' ? 'text-orange-500' : 'text-gray-500'}`}>
                  COD
                </span>
                <Truck
                  size={25}
                  strokeWidth={1}
                  className={`text-lg ${selectedMethod === 'cod' ? 'text-orange-500' : 'text-gray-500'}`}
                />
              </div>
              {/* <div className='flex flex-col items-center'>
                <img src='/path-to-payos-icon.svg' alt='PayOS' className='w-12 h-12' />
                <span className='text-sm'>PayOS</span>
              </div> */}
            </div>
          </div>
          <div className='ml-32'>
            <Button onClick={handleNavigateForm} className='w-56 h-11 text-white bg-orange-500 hover:bg-orange-600'>
              Place Order
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
