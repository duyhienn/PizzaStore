import { Button } from '@/components/ui/button'
import { ColumnDef } from '@tanstack/react-table'
import { ArrowUpDown } from 'lucide-react'
import { Size } from '@/types/menuItem.type'
import CellAction from '@/pages/Admin/Sizes/TableSize/cell-action'

export const columnSizeDef: ColumnDef<Size>[] = [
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
      return <div className='w-[200px] pl-4'>{row.original.id}</div>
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
