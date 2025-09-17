import { useMemo } from 'react'
import { DataTable } from '@/components/ui/data-table'
import { columnDef } from './TableMenuItem/column'
import { useQuery } from '@tanstack/react-query'
import menuItemApi from '@/apis/menu.api'
import { MenuItemResponse } from '@/types/menuItem.type'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router'
import path from '@/constants/path'
import { DataTableSkeleton } from '@/components/DataTableSkeleton/DataTableSkeleton'
export default function MenuItem() {
  const navigate = useNavigate()
  const { data, isLoading } = useQuery({
    queryKey: ['menuItems'],
    queryFn: () => menuItemApi.getAllMenuItem()
  })

  const menuItemsData: MenuItemResponse[] = useMemo(() => {
    return data?.data.data ?? []
  }, [data])

  return (
    <div className='px-4'>
      <div className='flex justify-between items-center'>
        <div>
          <h1 className='text-3xl font-bold'>MenuItems</h1>
          <p className='text-sm'>Manage MenuItems</p>
        </div>
        <div className='mr-8'>
          <Button
            onClick={() => navigate(path.menuItemAdd)}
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
        <DataTable columns={columnDef} data={menuItemsData} />
      )}
    </div>
  )
}
