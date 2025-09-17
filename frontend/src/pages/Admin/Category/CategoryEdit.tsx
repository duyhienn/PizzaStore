import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useEffect, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router'
import categoryApi from '@/apis/category.api'
import { useMutation, useQuery } from '@tanstack/react-query'
import path from '@/constants/path'
import showToast from '@/utils/toast.utils'
import { DataTable } from '@/components/ui/data-table'
import { columnCategoryEditDef } from '@/pages/Admin/Category/TableCategory/column-edit'
import { MenuItemResponse } from '@/types/menuItem.type'

const schema = yup
  .object({
    name: yup.string().min(2, 'Category name must be at least 2 characters.').required('Category name is required.')
  })
  .required()

type FormData = yup.InferType<typeof schema>

export default function CategoryEdit() {
  const { id } = useParams()
  const navigate = useNavigate()

  const form = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: ''
    }
  })

  const { data: categoryData } = useQuery({
    queryKey: ['categoryById'],
    queryFn: () => categoryApi.getCategoryById(id as string)
  })

  const menuItemsData: MenuItemResponse[] = useMemo(() => {
    return categoryData?.data.data.menu_items ?? []
  }, [categoryData])

  const editCategoryMutation = useMutation({
    mutationFn: ({ id, body }: { id: string; body: { name: string } }) => categoryApi.editCategory(id, body)
  })

  useEffect(() => {
    if (categoryData) {
      form.setValue('name', categoryData.data.data.name)
    }
  }, [categoryData, form])

  async function onSubmit(values: FormData) {
    try {
      const response = await editCategoryMutation.mutateAsync({ id: id as string, body: values })
      if (response.data.statusCode === 200) {
        navigate(path.category)
        showToast({
          type: 'success',
          message: 'Update category successfully',
          autoClose: 2000,
          position: 'top-center'
        })
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='px-4'>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='w-2/5 space-y-8'>
          <FormField
            control={form.control}
            name='name'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category name</FormLabel>
                <FormControl>
                  <Input placeholder='Name' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type='submit'>Submit</Button>
        </form>
      </Form>

      <p className='text-2xl font-bold text-center my-4'>Category Related Menu Items</p>
      <DataTable columns={columnCategoryEditDef} data={menuItemsData} />
    </div>
  )
}
