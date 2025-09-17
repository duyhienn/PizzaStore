import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useMutation } from '@tanstack/react-query'
import categoryApi from '@/apis/category.api'
import path from '@/constants/path'
import { useNavigate } from 'react-router'
import showToast from '@/utils/toast.utils'

const schema = yup
  .object({
    name: yup.string().min(2, 'Category name must be at least 2 characters.').required('Category name is required.')
  })
  .required()

type FormData = yup.InferType<typeof schema>

export default function CategoryAdd() {
  const navigate = useNavigate()
  const form = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: ''
    }
  })

  const addCategoryMutation = useMutation({
    mutationFn: categoryApi.addCategory
  })

  async function onSubmit(values: FormData) {
    try {
      const response = await addCategoryMutation.mutateAsync(values)
      if (response.data.statusCode === 201) {
        navigate(path.category)
        showToast({
          type: 'success',
          message: 'Add category successfully',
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
    </div>
  )
}
