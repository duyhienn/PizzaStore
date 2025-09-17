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

const schema = yup
  .object({
    name: yup.string().min(2, 'Category name must be at least 2 characters.').required('Category name is required.')
  })
  .required()

type FormData = yup.InferType<typeof schema>

export default function SizeEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const form = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: ''
    }
  })

  const { data: sizeData } = useQuery({
    queryKey: ['sizeById'],
    queryFn: () => categoryApi.getSizeById(id as string)
  })

  const editSizeMutation = useMutation({
    mutationFn: ({ id, body }: { id: string; body: { name: string } }) => categoryApi.editSize(id, body)
  })

  useEffect(() => {
    if (sizeData) {
      form.setValue('name', sizeData.data.data.name)
    }
  }, [sizeData, form])

  async function onSubmit(values: FormData) {
    try {
      const response = await editSizeMutation.mutateAsync({ id: id as string, body: values })
      if (response.data.statusCode === 200) {
        navigate(path.size)
        showToast({
          type: 'success',
          message: 'Update size successfully',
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
