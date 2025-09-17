import { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { ArrowUpDown } from 'lucide-react'
import { Order } from '@/types/order.type'
import { getBadgeColorByOrderStatus, GMTToLocalStingTime } from '@/utils/utils'
import CellAction from '@/pages/Admin/PurchaseOrder/TablePurchaseOrder/cell-action'
import { Badge } from '@/components/ui/badge'
import StatusUpdater from '@/pages/Admin/PurchaseOrder/TablePurchaseOrder/StatusUpdater'
export const columnDef: ColumnDef<Order>[] = [
  {
    accessorKey: 'id',
    header: 'Order ID',
    cell: ({ cell, row }) => {
      return <div className='w-[200px] pl-4 truncate'>{row.original.id}</div>
    }
  },
  {
    accessorKey: 'items',
    header: 'Items',
    cell: ({ cell, row }) => {
      return <div className='w-[200px] pl-4 truncate'>{row.original.order_items.length}</div>
    }
  },
  {
    accessorKey: 'total_amount',
    header: ({ column }) => {
      return (
        <Button
          className='flex justify-center'
          variant='ghost'
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Total
          <ArrowUpDown className='h-4 w-4' />
        </Button>
      )
    },
    cell: ({ cell, row }) => {
      return <div className='w-[200px] pl-8 truncate'>{row.original.total_amount}</div>
    }
  },
  {
    accessorKey: 'order_status',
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
    cell: ({ cell, row }) => <StatusUpdater order={row.original} />
  },
  {
    accessorKey: 'created_at',
    header: ({ column }) => {
      return (
        <Button
          className='flex justify-center'
          variant='ghost'
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Order Date
          <ArrowUpDown className='h-4 w-4' />
        </Button>
      )
    },
    cell: ({ cell, row }) => {
      return <div className='w-[200px] truncate'>{GMTToLocalStingTime(row.original.created_at)}</div>
    }
  },
  {
    accessorKey: 'actions',
    header: ({ column }) => {
      return (
        <Button variant='ghost' className='hover:bg-transparent hover:text-muted-foreground cursor-default'>
          Actions
        </Button>
      )
    },
    cell: ({ row }) => <CellAction data={row.original} />
  }
]
