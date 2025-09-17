import { useEffect, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import * as yup from 'yup'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import categoryApi from '@/apis/category.api'
import { useMutation, useQuery } from '@tanstack/react-query'
import menuItemApi from '@/apis/menu.api'
import path from '@/constants/path'
import showToast from '@/utils/toast.utils'
import { isAxiosUnprocessableEntityError } from '@/utils/utils'
import { ErrorResponse } from '@/types/utils.type'
import { Images } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  description: yup.string().nullable(),
  category_id: yup.string().required('Category is required'),
  price: yup.number().min(1, 'Price must be positive').required('Price is required'),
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

const MenuItemAdd = () => {
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [previewFiles, setPreviewFiles] = useState<string[]>([])
  const form = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      description: '',
      category_id: '',
      price: 0
    },
    mode: 'onChange'
  })

  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryApi.getAllCategory()
  })

  const addMenuItemMutation = useMutation({
    mutationFn: menuItemApi.addMenuItem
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
    formData.append('description', data.description as string)
    formData.append('category_id', data.category_id as string)
    formData.append('price', data.price.toString())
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
      const response = await addMenuItemMutation.mutateAsync(formData)
      if (response.data.statusCode === 201) {
        navigate(path.menuItem)
        showToast({ type: 'success', message: 'Add Menu-item successfully', autoClose: 2000, position: 'top-center' })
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
        <h1 className='text-3xl font-bold'>Add Menu Item</h1>
        <p className='text-sm'>Add a new menu item to the store</p>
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
            name='description'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Input {...field} value={field.value ?? ''} placeholder='Description' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name='price'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Price</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type='number'
                    placeholder='Price'
                    onChange={(e) => {
                      const value = parseFloat(e.target.value)
                      field.onChange(isNaN(value) ? undefined : value) // Handle NaN
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name='category_id'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder='Select category' />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categoriesData?.data.data.map((cate) => (
                      <SelectItem key={cate.id} value={cate.id.toString()}>
                        {cate.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
                  className={`w-[200px] h-[200px] border border-gray-700  border-dashed rounded-md flex items-center justify-center cursor-pointer transition-colors`}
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

export default MenuItemAdd
