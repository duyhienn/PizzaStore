import orderApi from '@/apis/order.api'
import { Order } from '@/types/order.type'
import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { DataTable } from '@/components/ui/data-table'
import { DataTableSkeleton } from '@/components/DataTableSkeleton/DataTableSkeleton'
import { columnDef } from '@/pages/Purchase/TablePurchase/purchase-column'
import { Separator } from '@/components/ui/separator'
import { useNavigate } from 'react-router-dom'
import OrderStatusColorDescribe from '@/components/OrderStatusColorDescribe'

export default function Purchase() {
  const navigate = useNavigate()
  const { data, isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: () => orderApi.getOrders()
  })
  const ordersData: Order[] = useMemo(() => {
    return data?.data.data ?? []
  }, [data])

  return (
    <div className='container-cus1'>
      <div className='px-4 mt-4'>
        <div className='flex justify-between items-center'>
          <div>
            <h1 className='text-3xl font-bold'>Orders</h1>
            <p className='text-sm'>History of orders</p>
          </div>
          <OrderStatusColorDescribe />
        </div>

        <Separator className='my-4' />
        {isLoading ? (
          <DataTableSkeleton columnCount={5} rowCount={10} />
        ) : (
          <DataTable columns={columnDef} data={ordersData} />
        )}
      </div>
    </div>
  )
}
