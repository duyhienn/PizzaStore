import categoryApi from '@/apis/category.api'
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
import { Category } from '@/types/category.type'
import { MenuItemResponse, Size } from '@/types/menuItem.type'
import { ErrorResponse } from '@/types/utils.type'
import showToast from '@/utils/toast.utils'
import { isAxiosUnprocessableEntityError } from '@/utils/utils'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Edit, MoreHorizontal, Trash } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

interface Props {
  data: Size
}

export default function CellAction({ data }: Props) {
  const queryClient = useQueryClient()
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)

  const deleteIngredientMutation = useMutation({
    mutationFn: () => categoryApi.deleteIngredient(data.id.toString())
  })

  const onConfirm = async (isConfirm: boolean) => {
    if (isConfirm) {
      try {
        const res = await deleteIngredientMutation.mutateAsync()
        if (res.data.statusCode === 200) {
          queryClient.invalidateQueries({ queryKey: ['ingredientsForTable'] })
          showToast({
            message: res.data.message,
            type: 'success',
            autoClose: 2000,
            position: 'top-center'
          })
        }
      } catch (error) {
        if (isAxiosUnprocessableEntityError<ErrorResponse<any>>(error)) {
          const errorResponse = error.response?.data ?? error.response?.data?.errors
          showToast({
            message: errorResponse.message,
            type: 'error',
            autoClose: 2000,
            position: 'top-center'
          })
        }
      }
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
            <Link to={`${path.ingredient}/${data.id}`}>
              <Edit className='mr-2 h-4 w-4' /> Update
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Button
              variant='ghost'
              onClick={() => setOpen(true)}
              className='flex justify-start w-full focus-visible:ring-0'
            >
              <Trash className='mr-2 h-4 w-4' /> Delete
            </Button>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
