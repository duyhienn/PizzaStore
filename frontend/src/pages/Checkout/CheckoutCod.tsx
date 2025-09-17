import { useQuery } from '@tanstack/react-query'
import orderApi from '@/apis/order.api'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import path from '@/constants/path'
import { formatCurrency, GMTToLocalStingTime } from '@/utils/utils'
import { Card } from '@/components/ui/card'
import { useContext } from 'react'
import { AppContext } from '@/contexts/app.context'
import CollapsibleIngreOrder from '@/components/CollapsibleIngreOrder/CollapsibleIngreOrder'

export default function CheckoutCod() {
  const { state } = useLocation()
  const { profile } = useContext(AppContext)
  const { data: orderData } = useQuery({ queryKey: ['orderById'], queryFn: () => orderApi.getOrder(state?.order_id) })
  const order = orderData?.data.data

  return (
    <section id='success' className='container-cus1'>
      <div className='min-h-screen bg-background p-6 md:p-12'>
        <div className='mx-auto max-w-6xl grid gap-8 md:grid-cols-2'>
          <div className='space-y-8'>
            <div className='space-y-4'>
              <h1 className='text-4xl font-bold tracking-tight'>Thank you for your purchase!</h1>
              <p className='text-muted-foreground'>
                Your order will be processed within 24 hours during working days. We will notify you by email once your
                order has been shipped.
              </p>
            </div>
            <div className='space-y-6'>
              <h2 className='text-xl font-semibold'>Billing address</h2>
              <div className='space-y-2'>
                <div className='grid grid-cols-[100px_1fr]'>
                  <span className='text-muted-foreground'>Name</span>
                  <span>{order?.name}</span>
                </div>
                <div className='grid grid-cols-[100px_1fr]'>
                  <span className='text-muted-foreground'>Address</span>
                  <span>{order?.shipping_address}</span>
                </div>
                <div className='grid grid-cols-[100px_1fr]'>
                  <span className='text-muted-foreground'>Phone</span>
                  <span>{order?.phone}</span>
                </div>
                <div className='grid grid-cols-[100px_1fr]'>
                  <span className='text-muted-foreground'>Email</span>
                  <span>{profile?.email}</span>
                </div>
              </div>
            </div>
            <Button asChild className='bg-orange-500 hover:bg-orange-600 text-white px-8'>
              <Link to={path.userOrder}>Track Your Order</Link>
            </Button>
          </div>
          <Card className='p-6'>
            <h2 className='text-xl font-semibold mb-6'>Order Summary</h2>
            <div className='grid grid-cols-[160px_1fr_1fr] mb-6 text-sm'>
              <div className='text-muted-foreground py-1'>Date</div>
              <div className='text-muted-foreground border-l border-muted-foreground px-4 py-1'>Order Number</div>
              <div className='text-muted-foreground border-l border-muted-foreground px-4 py-1'>Payment Method</div>
              <div className='py-1'>{GMTToLocalStingTime(order?.created_at)}</div>
              <div className='border-l border-muted-foreground px-4 py-1'>{order?.id}</div>
              <div className='border-l border-muted-foreground px-4 py-1'>Cod</div>
            </div>
            <div className='space-y-4 mb-6'>
              {order?.order_items.map((item: any) => (
                <div key={item.id} className='grid grid-cols-[80px_1fr_auto] gap-4 items-center'>
                  <img src={item.image} alt={item.name} className='size-20 rounded-full object-cover' />
                  <div>
                    <h3 className='font-medium'>{item.name}</h3>
                    <p className='text-sm text-muted-foreground'>Size: {item?.size?.size_name}</p>
                    <p className='text-sm text-muted-foreground'>Qty: {item?.quantity}</p>
                  </div>
                  <div className='text-right'>{formatCurrency(item?.price * item?.quantity)}</div>
                  <CollapsibleIngreOrder item={item} />
                </div>
              ))}
            </div>
            <div className='space-y-2 text-sm'>
              <div className='flex justify-between'>
                <span className='text-muted-foreground'>Sub Total</span>
                <span>{formatCurrency(order?.total_amount || 0)}</span>
              </div>
              {/* <div className='flex justify-between'>
                <span className='text-muted-foreground'>Shipping</span>
                <span>$2.00</span>
              </div> */}
              {/* <div className='flex justify-between'>
                <span className='text-muted-foreground'>Tax</span>
                <span>$5.00</span>
              </div> */}
              <div className='flex justify-between pt-4 font-bold'>
                <span>Order Total</span>
                <span>{formatCurrency(order?.total_amount || 0)}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
