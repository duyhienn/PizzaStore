import { Button } from '@/components/ui/button'
import { ColumnDef } from '@tanstack/react-table'
import { ArrowUpDown } from 'lucide-react'
import { Ingredient } from '@/types/menuItem.type'
import CellAction from '@/pages/Admin/Ingredient/TableIngredient/cell-action'

export const columnIngredientDef: ColumnDef<Ingredient>[] = [
  {
    accessorKey: 'id',
    header: ({ column }) => {
      return (
        <Button variant='ghost' onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Id
          <ArrowUpDown className='h-4 w-4' />
        </Button>
      )
    },
    cell: ({ cell, row }) => {
      return <div className='pl-4'>{row.original.id}</div>
    }
  },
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
      return <div className='w-[200px] pl-4'>{row.original.name}</div>
    }
  },
  {
    accessorKey: 'actions',
    header: 'Actions',
    cell: ({ row }) => <CellAction data={row.original} />
  }
]
