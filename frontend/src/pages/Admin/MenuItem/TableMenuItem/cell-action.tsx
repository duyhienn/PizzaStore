import menuItemApi from '@/apis/menu.api'
import { Button } from '@/components/ui/button'
import ConfirmModal from '@/components/ui/confirm-modal'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import path from '@/constants/path'
import { MenuItemResponse } from '@/types/menuItem.type'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Edit, MoreHorizontal, Trash } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

interface Props {
  data: MenuItemResponse
}

export default function CellAction({ data }: Props) {
  const queryClient = useQueryClient()
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)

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

  return (
    <div className='w-[100px]'>
      <ConfirmModal isOpen={open} setOpen={setOpen} onConfirm={onConfirm} />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant='ghost' className='h-8 w-8 p-0'>
            <MoreHorizontal className='h-4 w-4' />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end'>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem asChild>
            <Link to={`${path.menuItem}/${data.id}`}>
              <Edit className='mr-2 h-4 w-4' /> Update
            </Link>
          </DropdownMenuItem>
          {/* <DropdownMenuItem asChild>
            <Button
              variant='ghost'
              onClick={() => setOpen(true)}
              className='flex justify-start w-full focus-visible:ring-0'
            >
              <Trash className='mr-2 h-4 w-4' /> Delete
            </Button>
          </DropdownMenuItem> */}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
