import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Check, NotebookPen, Plus, X } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { useForm, useFieldArray } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { sizesSchema, type SizesFormValues } from './schema'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import menuItemApi from '@/apis/menu.api'
import showToast from '@/utils/toast.utils'
import { MenuItemResponse, Size } from '@/types/menuItem.type'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ScrollArea } from '@/components/ui/scroll-area'
import { isAxiosUnprocessableEntityError } from '@/utils/utils'
import { ErrorResponse } from '@/types/utils.type'

interface MenuItemSizesFormProps {
  menuItemId: string
  sizesData: Size[]
  menuItemData: MenuItemResponse
}

export default function MenuItemSizesForm({ menuItemId, sizesData, menuItemData }: MenuItemSizesFormProps) {
  const queryClient = useQueryClient()
  const removeAllButtonRef = useRef<HTMLButtonElement>(null)
  const [editingSizeId, setEditingSizeId] = useState<string>('')
  const [menuItem, setMenuItem] = useState<MenuItemResponse>(menuItemData)
  const form = useForm<SizesFormValues>({
    resolver: yupResolver(sizesSchema),
    defaultValues: {
      sizes: []
    }
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'sizes'
  })

  useEffect(() => {
    setMenuItem(menuItemData)
  }, [menuItemData])

  const addMenuItemSizesMutation = useMutation({
    mutationFn: (data: SizesFormValues) => menuItemApi.addMenuItemSizes(menuItemId, data.sizes ?? [])
  })
  const editMenuItemSizeMutation = useMutation({
    // prettier-ignore
    mutationFn: ({idMenuItem,idMenuItemSize,body}: {
      idMenuItem: string
      idMenuItemSize: string
      body: { price: number }
    }) => menuItemApi.editMenuItemSize(idMenuItem, idMenuItemSize, body)
  })

  const deleteMenuItemSizeMutation = useMutation({
    mutationFn: (sizeId: string) => menuItemApi.deleteMenuItemSize(menuItemId, sizeId)
  })

  const handleRemoveSize = async (sizeId: string) => {
    try {
      const res = await deleteMenuItemSizeMutation.mutateAsync(sizeId)
      if (res.data.statusCode === 200) {
        queryClient.invalidateQueries({ queryKey: ['menuitemById'] })
      }
    } catch (error) {
      console.log(error)
    }
  }

  const handlePriceChange = (sizeIdRecord: string, price: string) => {
    setMenuItem((prev) => ({
      ...prev,
      menu_item_size: prev.menu_item_size.map((size) =>
        size.id.toString() === sizeIdRecord ? { ...size, price: parseFloat(price) } : size
      )
    }))
  }

  const handleCheckEditingAbortInMiddle = (newSizeId: string) => {
    if (editingSizeId !== '') {
      setEditingSizeId(newSizeId)
      setMenuItem(menuItemData)
    } else {
      setEditingSizeId(newSizeId)
    }
  }

  const handleCancelEdit = () => {
    setMenuItem(menuItemData)
    setEditingSizeId('')
  }

  const handleConfirmEdit = async (idMenuItem: string, idMenuItemSize: string) => {
    const price = menuItem.menu_item_size.find((size) => size.id.toString() === idMenuItemSize)?.price || 0
    console.log(idMenuItem, idMenuItemSize, price)
    try {
      const res = await editMenuItemSizeMutation.mutateAsync({
        idMenuItem,
        idMenuItemSize,
        body: { price }
      })
      if (res.data.statusCode === 200) {
        queryClient.invalidateQueries({ queryKey: ['menuitemById'] })
        setEditingSizeId('')
      }
    } catch (error) {
      console.log(error)
    }
  }

  const onSubmit = async (data: SizesFormValues) => {
    console.log(data)
    try {
      const res = await addMenuItemSizesMutation.mutateAsync(data)
      if (res.status === 201) {
        // prettier-ignore
        showToast({type: 'success', message: 'Updated sizes successfully', autoClose: 2000, position: 'top-center'})
        removeAllButtonRef.current?.click()
        queryClient.invalidateQueries({ queryKey: ['menuitemById'] })
      }
    } catch (error) {
      if (isAxiosUnprocessableEntityError<ErrorResponse>(error)) {
        const errorResponse = error.response?.data ?? error.response?.data?.errors
        form.setError(`sizes`, { message: errorResponse.message })
      }
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='w-full'>
        <div className='flex justify-between items-center'>
          <h3 className='text-md font-bold mr-8'>Sizes</h3>
          <div className='flex gap-x-4 items-center'>
            <div className='flex items-center gap-x-4'>
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, layout: { duration: 0.3 } }}
              >
                <Button type='button' variant='outline' onClick={() => append({ size_id: '', name: '', price: 0 })}>
                  <Plus size={20} />
                  Size
                </Button>
              </motion.div>
              <AnimatePresence mode='popLayout'>
                {fields.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button ref={removeAllButtonRef} type='button' variant='destructive' onClick={() => remove()}>
                      Remove fields
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Render Sizes */}
        <div className='mb-4'>
          <div className='flex justify-between items-center my-2'>
            <span className='font-semibold'>Name</span>
            <span className='font-semibold mr-36'>Price</span>
          </div>
          <Separator className='my-2' />

          {menuItem && menuItem.menu_item_size.length > 0 ? (
            <ScrollArea className='h-[200px]'>
              {menuItem.menu_item_size
                .map((menuItemSize) => menuItemSize)
                .sort((a, b) => {
                  const order = ['Small', 'Medium', 'Large']
                  return order.indexOf(a.size.name) - order.indexOf(b.size.name)
                })
                .map((size) => (
                  <div key={size.id} className='flex justify-between items-center mb-2 pr-3'>
                    <span className='text-sm'>{size.size.name}</span>
                    <div className='flex gap-x-2'>
                      <Input
                        value={size.price.toString()}
                        disabled={editingSizeId !== size.id.toString()}
                        className='disabled:cursor-default focus-visible:ring-transparent'
                        onChange={(e) => {
                          const newValue = e.target.value
                          if (newValue === '') {
                            handlePriceChange(size.id.toString(), '1')
                          } else if (/^\d*\.?\d*$/.test(newValue)) {
                            handlePriceChange(size.id.toString(), newValue)
                          }
                        }}
                      />

                      {editingSizeId === size.id.toString() ? (
                        <Button
                          className='size-[30px]'
                          type='button'
                          variant='outline'
                          onClick={() => handleConfirmEdit(size.menu_item_id.toString(), size.id.toString())} // confirm edit
                        >
                          <Check size={10} />
                        </Button>
                      ) : (
                        <Button
                          className='w-[30px] h-[30px]'
                          type='button'
                          variant='outline'
                          onClick={() => handleCheckEditingAbortInMiddle(size.id.toString())} //toggle edit
                        >
                          <NotebookPen size={10} />
                        </Button>
                      )}

                      {editingSizeId === size.id.toString() && (
                        <Button
                          className='w-[30px] h-[30px] border-red-500'
                          type='button'
                          variant='outline'
                          onClick={() => handleCancelEdit()} // cancel edit
                        >
                          <X size={10} color='red' />
                        </Button>
                      )}

                      <Button
                        className='hover:bg-red-500 hover:text-white'
                        type='button'
                        variant='ghost'
                        onClick={() => handleRemoveSize(size.id.toString())}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
            </ScrollArea>
          ) : (
            <div className='text-gray-500'>No sizes available</div>
          )}
        </div>

        {/* Render Ingredients */}
        <div></div>

        {fields.map((field, index) => (
          <div key={field.id} className='flex gap-x-4 items-center'>
            <FormField
              control={form.control}
              name={`sizes.${index}.size_id`}
              render={({ field }) => (
                <FormItem style={{ minHeight: '100px' }}>
                  <FormLabel>Size</FormLabel>
                  <Select
                    onValueChange={(v) => {
                      if (v !== '') {
                        field.onChange(v) // Cập nhật giá trị size_id
                        // Tìm và thiết lập name dựa trên size_id đã chọn
                        const selectedSize = sizesData.find((option) => option.id.toString() === v)
                        if (selectedSize) {
                          form.setValue(`sizes.${index}.name`, selectedSize.name) // Cập nhật name vào ô input ẩn
                        }
                      }
                    }}
                    value={field.value.toString()}
                    defaultValue={field.value.toString()}
                  >
                    <FormControl>
                      <SelectTrigger className='min-w-[115px]'>
                        <SelectValue placeholder='Select size' />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {sizesData?.map((option) => (
                        <SelectItem className='min-w-[115px]' key={option.id} value={option.id.toString()}>
                          {option.name}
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
              name={`sizes.${index}.name`}
              render={({ field }) => (
                <FormItem style={{ display: 'none' }}>
                  <FormControl>
                    <Input {...field} type='hidden' />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name={`sizes.${index}.price`}
              render={({ field }) => (
                <FormItem style={{ minHeight: '100px' }}>
                  <FormLabel>Price</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type='number'
                      className='focus-visible:ring-transparent'
                      placeholder='0'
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
            <Button type='button' variant='destructive' onClick={() => remove(index)}>
              Remove
            </Button>
          </div>
        ))}

        {form.formState?.errors?.sizes && (
          <p className='font-mono text-sm text-red-500'>{form.formState?.errors?.sizes?.message}</p>
        )}

        {fields.length > 0 && (
          <div className='flex gap-x-4'>
            <Button className='mt-4' type='submit'>
              Save Sizes
            </Button>
          </div>
        )}
      </form>
    </Form>
  )
}
