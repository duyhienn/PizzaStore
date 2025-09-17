import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import orderApi from '@/apis/order.api'
import { getBadgeColorByOrderStatus, isAxiosUnprocessableEntityError } from '@/utils/utils'
import { Badge } from '@/components/ui/badge'
import { Order } from '@/types/order.type'
import { ErrorResponse } from '@/types/utils.type'
import showToast from '@/utils/toast.utils'

interface Props {
  order: Order
}

export default function StatusUpdater({ order }: Props) {
  const [status, setStatus] = useState(order.order_status)
  const queryClient = useQueryClient()

  useEffect(() => {
    setStatus(order.order_status)
  }, [order])

  const updateStatusMutation = useMutation({
    mutationFn: (newStatus: string) => orderApi.updateOrderStatus(order.id.toString(), newStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getAdminOrders'] })
      setStatus(status)
    },
    onError: (error) => {
      if (isAxiosUnprocessableEntityError<ErrorResponse<any>>(error)) {
        const errorResponse = error.response?.data ?? error.response?.data?.errors
        showToast({
          message: errorResponse.message,
          type: 'error',
          autoClose: 2000,
          position: 'top-center'
        })
      }
      setStatus(order.order_status)
    }
  })

  const handleStatusUpdate = (newStatus: string) => {
    updateStatusMutation.mutate(newStatus)
  }

  return (
    <div className='w-[150px]'>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant='ghost' className='p-0 ring-0 border-0 focus-visible:ring-offset-0 focus-visible:ring-0'>
            <Badge className={`${getBadgeColorByOrderStatus(status)}`}>{status}</Badge>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end'>
          <DropdownMenuItem onClick={() => handleStatusUpdate('pending')}>Pending</DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleStatusUpdate('confirmed')}>Confirmed</DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleStatusUpdate('shipping')}>Shipping</DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleStatusUpdate('completed')}>Completed</DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleStatusUpdate('cancelled')}>Cancelled</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
