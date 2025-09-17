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
import menuItemApi from '@/apis/menu.api'
import { MenuItemResponse } from '@/types/menuItem.type'

interface Props {
  menuItem: MenuItemResponse
}

export default function StatusUpdater({ menuItem }: Props) {
  const [status, setStatus] = useState(menuItem.is_active)
  const queryClient = useQueryClient()

  useEffect(() => {
    setStatus(menuItem.is_active)
  }, [menuItem])

  const updateStatusMutation = useMutation({
    mutationFn: (newStatus: string) => menuItemApi.updateMenuItemStatus(menuItem.id.toString(), newStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categoryById'] })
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
      setStatus(menuItem.is_active)
    }
  })

  const handleStatusUpdate = (newStatus: string) => {
    const status = newStatus === 'activate' ? 1 : 0
    updateStatusMutation.mutate(status.toString())
  }

  console.log(status)

  return (
    <div className='w-[150px]'>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant='ghost' className='p-0 ring-0 border-0 focus-visible:ring-offset-0 focus-visible:ring-0'>
            <Badge
              style={{ pointerEvents: 'none' }}
              className={`${menuItem.is_active ? 'bg-green-500' : 'bg-gray-400'} hover:bg-none`}
            >
              {menuItem.is_active ? 'Active' : 'Inactive'}
            </Badge>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end'>
          <DropdownMenuItem onClick={() => handleStatusUpdate('activate')}>Activate</DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleStatusUpdate('deactivate')}>Deactivate</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
