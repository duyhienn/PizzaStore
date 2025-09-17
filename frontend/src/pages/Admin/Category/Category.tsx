import categoryApi from '@/apis/category.api'
import { DataTableSkeleton } from '@/components/DataTableSkeleton/DataTableSkeleton'
import { Button } from '@/components/ui/button'
import { DataTable } from '@/components/ui/data-table'
import { Separator } from '@/components/ui/separator'
import path from '@/constants/path'
import { columnCategoryDef } from '@/pages/Admin/Category/TableCategory/column'
import type { Category } from '@/types/category.type'
import { useQuery } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { useMemo } from 'react'
import { useNavigate } from 'react-router'

export default function Category() {
  const navigate = useNavigate()
  const { data, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryApi.getAllCategory()
  })

  const categoriesData: Category[] = useMemo(() => {
    return data?.data.data ?? []
  }, [data])

  return (
    <div className='px-4'>
      <div className='flex justify-between items-center'>
        <div>
          <h1 className='text-3xl font-bold'>Category</h1>
          <p className='text-sm'>Manage Category</p>
        </div>
        <div>
          <Button
            onClick={() => navigate(path.categoryAdd)}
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
        <DataTable columns={columnCategoryDef} data={categoriesData} />
      )}
    </div>
  )
}
