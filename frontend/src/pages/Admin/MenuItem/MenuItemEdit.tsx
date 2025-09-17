import { useEffect, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import * as yup from 'yup'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Button } from '@/components/ui/button'
import { useNavigate, useParams } from 'react-router-dom'
import categoryApi from '@/apis/category.api'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import menuItemApi from '@/apis/menu.api'
import { Images, Plus } from 'lucide-react'
import { ErrorResponse } from '@/types/utils.type'
import { isAxiosUnprocessableEntityError } from '@/utils/utils'
import path from '@/constants/path'
import showToast from '@/utils/toast.utils'
import { Switch } from '@/components/ui/switch'
import { menuItemSchema, type MenuItemFormValues } from './schema'
import MenuItemSizesForm from './MenuItemSizesForm'
import MenuItemIngredientsForm from '@/pages/Admin/MenuItem/MenuItemIngredientsForm'
import { Separator } from '@/components/ui/separator'

const SkeletonLoader = () => (
  <div className='w-[200px] h-[200px] border border-gray-700 border-dashed rounded-md animate-pulse flex items-center justify-center'>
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
  const form = useForm<MenuItemFormValues>({
    resolver: yupResolver(menuItemSchema),
    defaultValues: {
      name: '',
      description: '',
      category_id: '',
      is_active: false
    }
  })

  const { data: menuItemData, isLoading } = useQuery({
    queryKey: ['menuitemById'],
    queryFn: () => menuItemApi.getMenuItemById(id as string)
  })

  const { data: ingredientsData } = useQuery({
    queryKey: ['ingredients'],
    queryFn: () => categoryApi.getIngredients()
  })

  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryApi.getAllCategory()
  })

  const { data: sizesData } = useQuery({
    queryKey: ['sizes'],
    queryFn: () => categoryApi.getSize()
  })
  const updateMenuItemMutation = useMutation({
    mutationFn: ({ formData, id }: { formData: FormData; id: string }) => menuItemApi.editMenuItemMutation(formData, id)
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
    if (menuItemData) {
      form.setValue('name', menuItemData.data.data.name)
      form.setValue('description', menuItemData.data.data.description)
      form.setValue('category_id', menuItemData.data.data.category_id.toString())
      form.setValue('is_active', menuItemData.data.data.is_active)
      form.setValue('price', menuItemData.data.data.price)
      if (menuItemData.data.data.image && previewFiles.length === 0) {
        setImagePreviewDB(menuItemData.data.data.image)
      }
    }
  }, [form, menuItemData, menuItemData?.data.data])

  const onSubmit = async (data: MenuItemFormValues) => {
    const formData = new FormData()
    formData.append('_method', 'PUT')
    formData.append('name', data.name)
    formData.append('description', data.description as string)
    formData.append('category_id', data.category_id as string)
    formData.append('is_active', data.is_active ? '1' : '0')
    formData.append('price', data.price?.toString() ?? '')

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
      const response = await updateMenuItemMutation.mutateAsync({ formData, id: id as string })
      if (response.data.statusCode === 200) {
        // navigate(path.menuItem)
        showToast({
          type: 'success',
          message: 'Updated menu item successfully',
          autoClose: 2000,
          position: 'top-center'
        })
        queryClient.invalidateQueries({ queryKey: ['menuitemById'] })
        handleRevokePreviewFile()
      }
    } catch (error) {
      if (isAxiosUnprocessableEntityError<ErrorResponse<MenuItemFormValues>>(error)) {
        const formError = error.response?.data?.data ?? error.response?.data?.errors
        if (formError) {
          Object.keys(formError).forEach((key) => {
            form.setError(key as keyof MenuItemFormValues, {
              message: String(formError[key as keyof MenuItemFormValues] || ''),
              type: 'Server'
            })
          })
        }
      }
    }
  }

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
                        value={field.value ?? ''}
                        onChange={(e) => {
                          const value = parseFloat(e.target.value)
                          field.onChange(isNaN(value) ? undefined : value)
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
                    <Select
                      onValueChange={(v) => v != '' && field.onChange(v)}
                      value={field.value}
                      defaultValue={field.value}
                    >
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
                name='is_active'
                render={({ field }) => (
                  <FormItem
                    className={`flex flex-row items-center justify-between rounded-lg
                    ${form.watch('is_active') ? 'border-green-500' : 'border-gray-300'}
                    border p-3 shadow-sm`}
                  >
                    <div className='space-y-0.5'>
                      <FormLabel>Status</FormLabel>
                    </div>
                    <FormControl>
                      <Switch
                        className='data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-gray-300'
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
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
                className={`overflow-hidden w-[200px] h-[200px] border border-gray-700 border-dashed rounded-md flex items-center justify-center cursor-pointer transition-colors`}
                onClick={() => fileInputRef.current?.click()}
              >
                {isLoading ? (
                  <SkeletonLoader />
                ) : (
                  <>
                    {imagePreviewFromDB && (
                      <img className=' w-full h-full rounded-md object-cover aspect-square' src={imagePreviewFromDB} />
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
                <Button className='min-w-[100px]' type='submit'>
                  Save
                </Button>
              </div>
            </div>
          </form>
        </Form>

        {menuItemData?.data.data.category.name === 'Pizza' && (
          <div className='w-1/2'>
            <div className='min-h-[50%]'>
              {menuItemData?.data.data && (
                <MenuItemSizesForm
                  menuItemId={id as string}
                  sizesData={sizesData?.data.data ?? []}
                  menuItemData={menuItemData.data.data}
                />
              )}
            </div>

            <div className='my-6 h-[6px] bg-orange-500 rounded-sm'></div>

            <div className='min-h-[50%]'>
              {menuItemData?.data.data && (
                <MenuItemIngredientsForm
                  menuItemId={id as string}
                  ingredientsData={ingredientsData?.data.data ?? []}
                  menuItemData={menuItemData.data.data}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
