import { Button } from '@/components/ui/button'
import path from '@/constants/path'
import CellAction from '@/pages/Admin/Category/TableCategory/cell-action'
import { Category } from '@/types/category.type'
import { ColumnDef, Row, RowData } from '@tanstack/react-table'
import { ArrowUpDown } from 'lucide-react'

import '@tanstack/react-table' //or vue, svelte, solid, qwik, etc.

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    link?: (row: Row<TData>) => string
  }
}

export const columnCategoryDef: ColumnDef<Category>[] = [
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
    },
    meta: {
      link: (row: Row<Category>) => `${path.category}/${row.original.id}`
    }
  },
  {
    accessorKey: 'name',
    header: ({ column }) => {
      return (
        <Button variant='ghost' onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Name
          <ArrowUpDown className='h-4 w-4 truncate' />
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
