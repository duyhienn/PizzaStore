import { DataTableSkeleton } from '@/components/DataTableSkeleton/DataTableSkeleton'
import { Separator } from '@/components/ui/separator'
import { DataTable } from '@/components/ui/data-table'
import { Plus } from 'lucide-react'
import { useMemo } from 'react'
import { Button } from '@/components/ui/button'
import categoryApi from '@/apis/category.api'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import type { Ingredient } from '@/types/menuItem.type'
import path from '@/constants/path'
import { columnIngredientDef } from './TableIngredient/ingredient-column'

export default function Ingredient() {
  const navigate = useNavigate()
  const { data, isLoading } = useQuery({
    queryKey: ['ingredientsForTable'],
    queryFn: () => categoryApi.getIngredients()
  })

  const ingredientData: Ingredient[] = useMemo(() => {
    return data?.data.data ?? []
  }, [data])

  return (
    <div className='px-4'>
      <div className='flex justify-between items-center'>
        <div>
          <h1 className='text-3xl font-bold'>Ingredients</h1>
          <p className='text-sm'>Manage Ingredients</p>
        </div>
        <div className='mr-8'>
          <Button
            onClick={() => navigate(path.ingredientAdd)}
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
        <DataTable columns={columnIngredientDef} data={ingredientData} />
      )}
    </div>
  )
}
