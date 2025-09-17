import { ColumnDef } from '@tanstack/react-table'
import { MenuItemResponse } from '@/types/menuItem.type'
import CellAction from '@/pages/Admin/MenuItem/TableMenuItem/cell-action'
import { Button } from '@/components/ui/button'
import { ArrowUpDown } from 'lucide-react'

export const columnDef: ColumnDef<MenuItemResponse>[] = [
  {
    accessorKey: 'image',
    header: 'Image',
    cell: ({ cell, row }) => {
      return (
        <div className='w-[56px] h-[56px]'>
          <img className='w-full h-full rounded-md object-cover aspect-square' src={row.original.image} alt='' />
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
      return <div className='w-[200px] pl-4 truncate'>{row.original.category.name}</div>
    }
  },
  {
    accessorKey: 'description',
    header: 'Description'
  },
  {
    accessorKey: 'actions',
    header: 'Actions',
    cell: ({ row }) => <CellAction data={row.original} />
  }
]
