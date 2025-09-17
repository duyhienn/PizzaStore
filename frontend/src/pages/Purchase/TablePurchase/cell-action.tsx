import menuItemApi from '@/apis/menu.api'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Order } from '@/types/order.type'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import orderApi from '@/apis/order.api'
import { formatCurrency } from '@/utils/utils'
import CollapsibleIngreOrder from '@/components/CollapsibleIngreOrder/CollapsibleIngreOrder'
import { Card } from '@/components/ui/card'
import { GMTToLocalStingTime } from '@/utils/utils'
import { ScrollArea } from '@/components/ui/scroll-area'

interface Props {
  data: Order
}

export default function CellAction({ data }: Props) {
  const queryClient = useQueryClient()
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)

  const { data: orderDetailsQuery } = useQuery({
    queryKey: ['orderDetails', data.id],
    queryFn: () => orderApi.getOrder(data.id.toString())
  })

  const order = orderDetailsQuery?.data.data

  const markAsReceivedMutation = useMutation({
    mutationFn: () => orderApi.markAsReceived(data.id.toString())
  })

  const deleteMutation = useMutation({
    mutationFn: () => menuItemApi.deleteMenuItem(data.id.toString())
  })

  const onConfirm = (isConfirm: boolean) => {
    if (isConfirm) {
      deleteMutation.mutate(undefined, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['menuItems'] })
        }
      })
    }
  }

  const handleMarkAsReceived = async () => {
    try {
      const res = await markAsReceivedMutation.mutateAsync()
      if (res.data.statusCode === 200) {
        queryClient.invalidateQueries({ queryKey: ['orders'] })
        setOpen(false)
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='w-[100px]'>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant='ghost' className='hover:bg-gray-200'>
            View Details
          </Button>
        </DialogTrigger>
        <DialogContent className='min-w-[1000px]'>
          <DialogHeader>
            <DialogTitle className='text-lg font-semibold'>Order ID: {order?.id}</DialogTitle>
            <ScrollArea className='h-[600px]'>
              <Card className='p-6'>
                <h2 className='text-xl font-semibold mb-6'>Order Summary</h2>
                <div className='grid grid-cols-[1fr_1fr_1fr_1fr] mb-6 text-sm'>
                  <div className='text-muted-foreground py-1'>Date</div>
                  <div className='text-muted-foreground border-l border-muted-foreground px-4 py-1'>Order Number</div>
                  <div className='text-muted-foreground border-l border-muted-foreground px-4 py-1'>Payment Method</div>
                  <div className='text-muted-foreground border-l border-muted-foreground px-4 py-1'>Order Status</div>
                  <div className='py-1'>{GMTToLocalStingTime(order?.created_at)}</div>
                  <div className='border-l border-muted-foreground px-4 py-1'>{order?.id}</div>
                  <div className='border-l border-muted-foreground px-4 py-1'>
                    {order?.stripe_session_id ? 'Visa' : 'COD'}
                  </div>
                  <div className='border-l border-muted-foreground px-4 py-1'>{order?.order_status}</div>
                </div>

                <div className='border-b pb-4 mb-4'>
                  <div className='text-xl font-semibold'>Shipping Information</div>
                  <div className='flex gap-4'>
                    <div className='flex flex-col'>
                      <span className='text-sm text-muted-foreground'>Name</span>
                      <span className='text-sm text-muted-foreground'>Address</span>
                      <span className='text-sm text-muted-foreground'>Phone</span>
                    </div>
                    <div className='flex flex-col'>
                      <span className='text-sm text-muted-foreground'>{order?.name}</span>
                      <span className='text-sm text-muted-foreground'>{order?.shipping_address}</span>
                      <span className='text-sm text-muted-foreground'>{order?.phone}</span>
                    </div>
                  </div>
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
                  <div className='flex justify-between pt-4 font-bold'>
                    <span>Order Total</span>
                    <span>{formatCurrency(order?.total_amount || 0)}</span>
                  </div>
                </div>
              </Card>
            </ScrollArea>
          </DialogHeader>
          <DialogFooter>
            {order?.order_status === 'shipping' && (
              <Button className='mt-4 bg-green-500 hover:bg-green-600' onClick={handleMarkAsReceived}>
                Mark as Received
              </Button>
            )}
            <Button className='mt-4' onClick={() => setOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
