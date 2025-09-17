import { useMemo } from 'react'
import { DataTable } from '@/components/ui/data-table'
import { useQuery } from '@tanstack/react-query'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router'
import path from '@/constants/path'
import { DataTableSkeleton } from '@/components/DataTableSkeleton/DataTableSkeleton'
import categoryApi from '@/apis/category.api'
import type { Size } from '@/types/menuItem.type'
import { columnSizeDef } from '@/pages/Admin/Sizes/TableSize/size-column'
export default function Size() {
  const navigate = useNavigate()
  const { data, isLoading } = useQuery({
    queryKey: ['sizesForTable'],
    queryFn: () => categoryApi.getSize()
  })

  const sizeData: Size[] = useMemo(() => {
    return data?.data.data ?? []
  }, [data])

  return (
    <div className='px-4'>
      <div className='flex justify-between items-center'>
        <div>
          <h1 className='text-3xl font-bold'>Sizes</h1>
          <p className='text-sm'>Manage Sizes</p>
        </div>
        <div className='mr-8'>
          <Button
            onClick={() => navigate(path.sizeAdd)}
            className='py-3 px-2 rounded-sm bg-orange-500 hover:bg-orange-600'
          >
            <Plus size={35} color='#fff' />
            Add new
          </Button>
        </div>
      </div>

      <Separator className='my-4' />

      {isLoading ? (
        <DataTableSkeleton columnCount={5} rowCount={10} />
      ) : (
        <DataTable columns={columnSizeDef} data={sizeData} />
      )}
    </div>
  )
}
