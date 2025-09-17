import categoryApi from '@/apis/category.api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useMutation } from '@tanstack/react-query'
import { Separator } from '@/components/ui/separator'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { isAxiosUnprocessableEntityError } from '@/utils/utils'
import showToast from '@/utils/toast.utils'
import { ErrorResponse } from '@/types/utils.type'
import path from '@/constants/path'
import { FormField, Form, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import { Images } from 'lucide-react'
const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  image: yup
    .mixed<File[]>()
    .test('fileSize', 'File size should be less than 2MB', (value) => {
      const files = value instanceof FileList ? Array.from(value) : value
      return Array.isArray(files) && files.every((file) => file.size <= 2097152)
    })
    .test('fileFormat', 'Unsupported file format. Please upload png, jpeg, jpg', (value) => {
      const validFormats = ['image/png', 'image/jpeg', 'image/jpg']
      const files = value instanceof FileList ? Array.from(value) : value
      return Array.isArray(files) && files.every((file) => validFormats.includes(file.type))
    })
})
export type FormValues = yup.InferType<typeof schema>

export default function IngredientAdd() {
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [previewFiles, setPreviewFiles] = useState<string[]>([])
  const form = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: ''
    },
    mode: 'onChange'
  })

  const addIngredientMutation = useMutation({
    mutationFn: categoryApi.addIngredient
  })

  const handlePreviewFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      let isValidFile = true
      const fileArray = Array.from(files)
      if (fileArray.length > 0) {
        fileArray.forEach((file) => {
          if (!['png', 'jpeg', 'jpg'].includes(file.type.split('/')[1])) {
            isValidFile = false
            return
          }
        })
      }
      if (!isValidFile) {
        return
      }
    }
    if (files) {
      const fileArray = Array.from(files)
      const filePreviews: string[] = []

      fileArray.forEach((file) => {
        const fileUrl = URL.createObjectURL(file) // Tạo URL xem trước
        filePreviews.push(fileUrl) // Thêm URL vào mảng
      })

      setPreviewFiles(filePreviews) // Cập nhật trạng thái với các URL xem trước
    }
  }

  useEffect(() => {
    return () => {
      previewFiles.forEach((file) => URL.revokeObjectURL(file))
    }
  }, [previewFiles])

  const onSubmit = async (data: FormValues) => {
    const formData = new FormData()
    formData.append('name', data.name)
    if (data.image) {
      const imagesArray = Array.isArray(data.image) ? data.image : Array.from(data.image)
      imagesArray.forEach((file) => {
        if (file instanceof Blob) {
          formData.append('image', file)
        } else {
          console.error('Expected a File or Blob, but received:', file)
        }
      })
    }
    console.table([...formData])
    try {
      const response = await addIngredientMutation.mutateAsync(formData)
      if (response.data.statusCode === 201) {
        navigate(path.ingredient)
        showToast({ type: 'success', message: 'Add Ingredient successfully', autoClose: 2000, position: 'top-center' })
      }
    } catch (error) {
      console.log(error)
      if (isAxiosUnprocessableEntityError<ErrorResponse<FormValues>>(error)) {
        const formError = error.response?.data?.data ?? error.response?.data?.errors
        if (formError) {
          Object.keys(formError).forEach((key) => {
            form.setError(key as keyof FormValues, {
              message: String(formError[key as keyof FormValues] || ''),
              type: 'Server'
            })
          })
        }
      }
    }
  }

  return (
    <div className='px-4'>
      <div>
        <h1 className='text-3xl font-bold'>Add New Ingredient</h1>
        <p className='text-sm'>Add a new ingredient the warehouse</p>
      </div>

      <Separator className='my-4' />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='w-2/5 space-y-6' encType='multipart/form-data'>
          <FormField
            control={form.control}
            name='name'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input {...field} placeholder='Name' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='image'
            render={({ field: { value, onChange, ...fieldProps } }) => (
              <FormItem>
                <FormLabel>Image</FormLabel>
                <FormControl>
                  <Input
                    {...fieldProps}
                    placeholder='Image'
                    type='file'
                    multiple
                    onChange={(e) => {
                      onChange(e.target.files)
                      handlePreviewFile(e)
                    }}
                    ref={fileInputRef}
                    className='hidden'
                  />
                </FormControl>
                <div
                  className={`size-[100px] border border-gray-700  border-dashed rounded-md flex items-center justify-center cursor-pointer transition-colors`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <>
                    <Images className='w-10 h-10 text-gray-400' />
                    {form.formState.errors.image?.message === undefined &&
                      previewFiles?.map((file, index) => (
                        <img
                          key={index}
                          src={file}
                          alt={`Preview ${index}`}
                          className='w-full h-full rounded-md object-cover aspect-square'
                        />
                      ))}
                  </>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className='flex justify-start'>
            <Button type='submit'>Submit</Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
