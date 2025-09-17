import { useEffect, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import * as yup from 'yup'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Button } from '@/components/ui/button'
import { useNavigate, useParams } from 'react-router-dom'
import categoryApi from '@/apis/category.api'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import menuItemApi from '@/apis/menu.api'
import { Images } from 'lucide-react'
import { ErrorResponse } from '@/types/utils.type'
import { isAxiosUnprocessableEntityError } from '@/utils/utils'
import showToast from '@/utils/toast.utils'
import path from '@/constants/path'

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  image: yup
    .mixed<File[]>()
    .nullable()
    .test('fileSize', 'File size should be less than 2MB', (value) => {
      if (!value) return true
      const files = value instanceof FileList ? Array.from(value) : value
      return Array.isArray(files) && files.every((file) => file.size <= 2097152)
    })
    .test('fileFormat', 'Unsupported file format. Please upload png, jpeg, jpg', (value) => {
      if (!value) return true
      const validFormats = ['image/png', 'image/jpeg', 'image/jpg']
      const files = value instanceof FileList ? Array.from(value) : value
      return Array.isArray(files) && files.every((file) => validFormats.includes(file.type))
    })
})
export type FormValues = yup.InferType<typeof schema>

const SkeletonLoader = () => (
  <div className='size-[100px] border border-gray-500 border-dashed rounded-md animate-pulse flex items-center justify-center'>
    <div className='w-full h-full rounded-md bg-gray-300' />
  </div>
)

export default function MenuItemEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [previewFiles, setPreviewFiles] = useState<string[]>([])
  const [imagePreviewFromDB, setImagePreviewDB] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const form = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: ''
    }
  })

  const { data: ingredientData, isLoading } = useQuery({
    queryKey: ['ingredientById'],
    queryFn: () => categoryApi.getIngredientById(id as string)
  })

  const updateIngredientMutation = useMutation({
    mutationFn: ({ formData, id }: { formData: FormData; id: string }) => categoryApi.editIngredient(formData, id)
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
      setImagePreviewDB('')
    }
  }

  const handleRevokePreviewFile = () => {
    previewFiles.forEach((file) => URL.revokeObjectURL(file))
    setPreviewFiles([])
  }

  useEffect(() => {
    return () => {
      previewFiles.forEach((file) => URL.revokeObjectURL(file))
    }
  }, [previewFiles])

  useEffect(() => {
    if (ingredientData) {
      form.setValue('name', ingredientData.data.data.name)
      if (ingredientData.data.data.image) {
        setImagePreviewDB(ingredientData.data.data.image)
      }
    }
  }, [form, ingredientData, ingredientData?.data.data])

  const onSubmit = async (data: FormValues) => {
    const formData = new FormData()
    formData.append('_method', 'PUT')
    formData.append('name', data.name)
    if (data.image) {
      const imagesArray = Array.isArray(data.image) ? data.image : Array.from(data.image)
      imagesArray.forEach((file) => {
        if (file instanceof Blob) {
          formData.append('image', file)
        }
      })
    }
    console.table([...formData])
    try {
      const response = await updateIngredientMutation.mutateAsync({ formData, id: id as string })
      if (response.data.statusCode === 200) {
        navigate(path.ingredient)
        showToast({
          type: 'success',
          message: 'Updated ingredient successfully',
          autoClose: 2000,
          position: 'top-center'
        })
        queryClient.invalidateQueries({ queryKey: ['ingredientById'] })
        handleRevokePreviewFile()
      }
    } catch (error) {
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

  console.log(isLoading)

  return (
    <div className='px-4'>
      <div className='flex gap-x-10'>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='flex flex-col justify-between w-1/2 space-y-6'>
            <div className='space-y-4'>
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
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div
                className={`size-[100px] border border-gray-700 border-dashed rounded-md flex items-center justify-center cursor-pointer transition-colors`}
                onClick={() => fileInputRef.current?.click()}
              >
                {isLoading ? (
                  <SkeletonLoader />
                ) : (
                  <>
                    {imagePreviewFromDB && (
                      <img className='w-full h-full rounded-md object-cover aspect-square' src={imagePreviewFromDB} />
                    )}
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
                )}
              </div>

              <div className='flex justify-start'>
                <Button type='submit'>Submit</Button>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}
