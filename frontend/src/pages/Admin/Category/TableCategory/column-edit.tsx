import { ColumnDef } from '@tanstack/react-table'
import { MenuItemResponse } from '@/types/menuItem.type'
import { Button } from '@/components/ui/button'
import { ArrowUpDown } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import StatusUpdater from '@/pages/Admin/Category/TableCategory/StatusUpdater'

export const columnCategoryEditDef: ColumnDef<MenuItemResponse>[] = [
  {
    accessorKey: 'image',
    header: 'Image',
    cell: ({ cell, row }) => {
      return (
        <div className='w-[56px] h-[56px]'>
          <img className='w-full h-full rounded-md' src={row.original.image} alt='' />
        </div>
      )
    }
  },
  {
    accessorKey: 'name',
    header: ({ column }) => {
      return (
        <Button variant='ghost' onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Name
          <ArrowUpDown className='h-4 w-4' />
        </Button>
      )
    },
    cell: ({ cell, row }) => {
      return <div className='w-[200px] pl-4 truncate'>{row.original.name}</div>
    }
  },
  {
    accessorKey: 'category_id',
    header: ({ column }) => {
      return (
        <Button
          className='flex justify-center'
          variant='ghost'
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Category
          <ArrowUpDown className='h-4 w-4' />
        </Button>
      )
    },
    cell: ({ cell, row }) => {
      return <div className='w-[200px] pl-4 truncate'>{row.original.category_id}</div>
    }
  },
  {
    accessorKey: 'is_active',
    header: ({ column }) => {
      return (
        <Button
          className='flex justify-center'
          variant='ghost'
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Status
          <ArrowUpDown className='h-4 w-4' />
        </Button>
      )
    },
    cell: ({ cell, row }) => <StatusUpdater menuItem={row.original} />
  }
]
