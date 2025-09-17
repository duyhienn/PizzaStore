import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Check, NotebookPen, Plus, X } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { useForm, useFieldArray } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { IngredientsFormValues, ingredientsSchema } from './schema'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import menuItemApi from '@/apis/menu.api'
import showToast from '@/utils/toast.utils'
import { Ingredient, MenuItemResponse } from '@/types/menuItem.type'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollArea } from '@/components/ui/scroll-area'
import { isAxiosUnprocessableEntityError } from '@/utils/utils'
import { ErrorResponse } from '@/types/utils.type'

interface MenuItemSizesFormProps {
  menuItemId: string
  ingredientsData: Ingredient[]
  menuItemData: MenuItemResponse
}

export default function MenuItemSizesForm({ menuItemId, ingredientsData, menuItemData }: MenuItemSizesFormProps) {
  const queryClient = useQueryClient()
  const removeAllButtonRef = useRef<HTMLButtonElement>(null)
  const [editingIngredientId, setEditingIngredientId] = useState<string>('')
  const [menuItem, setMenuItem] = useState<MenuItemResponse>(menuItemData)
  const form = useForm<IngredientsFormValues>({
    resolver: yupResolver(ingredientsSchema),
    defaultValues: {
      ingredients: []
    }
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'ingredients'
  })

  useEffect(() => {
    setMenuItem(menuItemData)
  }, [menuItemData])

  const addIngredientsMutation = useMutation({
    mutationFn: (data: IngredientsFormValues) => menuItemApi.addMenuItemIngredients(menuItemId, data.ingredients ?? [])
  })

  const editMenuItemIngredientMutation = useMutation({
    // prettier-ignore
    mutationFn: ({idMenuItem,idMenuItemIngredient,body}: {
      idMenuItem: string
      idMenuItemIngredient: string
      body: { price: number }
    }) => menuItemApi.editMenuItemIngredient(idMenuItem, idMenuItemIngredient, body)
  })

  const deleteMenuItemIngredientMutation = useMutation({
    mutationFn: (ingredientId: string) => menuItemApi.deleteMenuItemIngredient(menuItemId, ingredientId)
  })

  const handleRemoveIngredient = async (ingredientId: string) => {
    try {
      const res = await deleteMenuItemIngredientMutation.mutateAsync(ingredientId)
      if (res.data.statusCode === 200) {
        queryClient.invalidateQueries({ queryKey: ['menuitemById'] })
      }
    } catch (error) {
      console.log(error)
    }
  }

  const handlePriceChange = (ingredientIdRecord: string, price: string) => {
    setMenuItem((prev) => ({
      ...prev,
      menu_item_ingredient: prev.menu_item_ingredient.map((ingredient) =>
        ingredient.id.toString() === ingredientIdRecord ? { ...ingredient, price: parseFloat(price) } : ingredient
      )
    }))
  }

  const handleCheckEditingAbortInMiddle = (newIngredientId: string) => {
    if (editingIngredientId !== '') {
      setEditingIngredientId(newIngredientId)
      setMenuItem(menuItemData)
    } else {
      setEditingIngredientId(newIngredientId)
    }
  }

  const handleCancelEdit = () => {
    setMenuItem(menuItemData)
    setEditingIngredientId('')
  }

  const handleConfirmEdit = async (idMenuItem: string, idMenuItemIngredient: string) => {
    const price =
      menuItem.menu_item_ingredient.find((ingredient) => ingredient.id.toString() === idMenuItemIngredient)?.price || 0
    try {
      const res = await editMenuItemIngredientMutation.mutateAsync({
        idMenuItem,
        idMenuItemIngredient,
        body: { price }
      })
      if (res.data.statusCode === 200) {
        queryClient.invalidateQueries({ queryKey: ['menuitemById'] })
        // prettier-ignore
        showToast({type: 'success', message: 'Update ingredient successfully', autoClose: 2000, position: 'top-center'})
        setEditingIngredientId('')
      }
    } catch (error) {
      console.log(error)
    }
  }

  const onSubmit = async (data: IngredientsFormValues) => {
    try {
      const res = await addIngredientsMutation.mutateAsync(data)
      if (res.status === 201) {
        showToast({ type: 'success', message: 'Updated sizes successfully', autoClose: 2000, position: 'top-center' })
        removeAllButtonRef.current?.click()
        queryClient.invalidateQueries({ queryKey: ['menuitemById'] })
      }
    } catch (error) {
      if (isAxiosUnprocessableEntityError<ErrorResponse>(error)) {
        const errorResponse = error.response?.data ?? error.response?.data?.errors
        form.setError(`ingredients`, { message: errorResponse.message })
      }
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='w-full'>
        <div className='flex justify-between items-center'>
          <h3 className='text-md mr-8 font-bold'>Ingredients</h3>
          <div className='flex gap-x-4 items-center'>
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, layout: { duration: 0.3 } }}
            >
              <Button type='button' variant='outline' onClick={() => append({ ingredient_id: '', price: 0 })}>
                <Plus size={20} />
                Ingredient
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
                  <Button
                    ref={removeAllButtonRef}
                    type='button'
                    variant='destructive'
                    onClick={() => {
                      remove()
                      form.clearErrors(`ingredients`)
                    }}
                  >
                    Remove fields
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Render Sizes */}
        <div className='mb-4'>
          <div className='flex justify-between items-center my-2'>
            <span className='font-semibold'>Name</span>
            <span className='font-semibold mr-36'>Price</span>
          </div>
          <Separator className='my-2' />
          {menuItem && menuItem.menu_item_ingredient.length > 0 ? (
            <ScrollArea className='h-[200px]'>
              {menuItem.menu_item_ingredient.map((ingredient) => (
                <div key={ingredient.id} className='flex justify-between items-center mb-2 pr-3'>
                  <div className='flex items-center gap-x-2'>
                    <img src={ingredient.ingredient.image} alt={ingredient.ingredient.name} className='w-6 h-6' />
                    <span className='text-sm'>{ingredient.ingredient.name}</span>
                  </div>
                  <div className='flex gap-x-2'>
                    <Input
                      value={ingredient.price.toString()}
                      disabled={editingIngredientId !== ingredient.id.toString()}
                      className='disabled:cursor-default focus-visible:ring-transparent'
                      onChange={(e) => {
                        const newValue = e.target.value
                        if (newValue === '') {
                          handlePriceChange(ingredient.id.toString(), '1')
                        } else if (/^\d*\.?\d*$/.test(newValue)) {
                          handlePriceChange(ingredient.id.toString(), newValue)
                        }
                      }}
                    />

                    {editingIngredientId === ingredient.id.toString() ? (
                      <Button
                        className='size-[30px]'
                        type='button'
                        variant='outline'
                        onClick={() => handleConfirmEdit(ingredient.menu_item_id.toString(), ingredient.id.toString())} // confirm edit
                      >
                        <Check size={10} />
                      </Button>
                    ) : (
                      <Button
                        className='w-[30px] h-[30px]'
                        type='button'
                        variant='outline'
                        onClick={() => handleCheckEditingAbortInMiddle(ingredient.id.toString())} //toggle edit
                      >
                        <NotebookPen size={10} />
                      </Button>
                    )}

                    {editingIngredientId === ingredient.id.toString() && (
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
                      onClick={() => handleRemoveIngredient(ingredient.id.toString())}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </ScrollArea>
          ) : (
            <div className='text-gray-500'>No ingredients available</div>
          )}
        </div>

        {/* Render Ingredients */}
        <div></div>

        {fields.map((field, index) => (
          <div key={field.id} className='flex gap-x-4 items-center'>
            <FormField
              control={form.control}
              name={`ingredients.${index}.ingredient_id`}
              render={({ field }) => (
                <FormItem style={{ minHeight: '100px' }}>
                  <FormLabel>Size</FormLabel>
                  <Select
                    onValueChange={(v) => v != '' && field.onChange(v)}
                    value={field.value.toString()}
                    defaultValue={field.value.toString()}
                  >
                    <FormControl>
                      <SelectTrigger className='min-w-[185px]'>
                        <SelectValue placeholder='Select Ingredient' />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {ingredientsData?.map((option) => (
                        <SelectItem className='min-w-[185px]' key={option.id} value={option.id.toString()}>
                          <div className='flex items-center gap-x-2'>
                            <img src={option.image} alt={option.name} className='w-5 h-5' />
                            {option.name}
                          </div>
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
              name={`ingredients.${index}.price`}
              render={({ field }) => (
                <FormItem style={{ minHeight: '100px' }}>
                  <FormLabel>Price</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type='number'
                      placeholder='0'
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
            <Button
              type='button'
              variant='destructive'
              onClick={() => {
                form.clearErrors(`ingredients`)
                remove(index)
              }}
            >
              Remove
            </Button>
          </div>
        ))}

        {form.formState?.errors?.ingredients && (
          <p className='font-mono text-sm text-red-500'>{form.formState?.errors?.ingredients?.message}</p>
        )}

        {fields.length > 0 && (
          <div className='flex gap-x-4 pb-4 mt-4'>
            <Button type='submit'>Save Ingredients</Button>
          </div>
        )}
      </form>
    </Form>
  )
}

//  <div className='w-2/5'>
//  <div className='flex justify-between items-center'>
//    <h3 className='text-md font-medium mr-8'>Sizes</h3>
//    <Button type='button' variant='outline' onClick={() => append({ size_id: '', price: 0 })}>
//      <Plus size={20} />
//      Add Size
//    </Button>
//  </div>

//  <div className='mb-4'>
//    <div className='flex justify-between items-center mb-2'>
//      <span className='font-semibold'>Name</span>
//      <span className='font-semibold'>Price</span>
//    </div>
//    <Separator className='my-2' />
//    {menuItemData?.data?.data?.menu_item_size && menuItemData.data.data.menu_item_size.length > 0 ? (
//      menuItemData.data.data.menu_item_size.map((size) => (
//        <div key={size.id} className='flex justify-between items-center'>
//          <span>{size.size.name}</span>
//          <span>{size.price}</span>
//        </div>
//      ))
//    ) : (
//      <div className='text-gray-500'>No sizes available</div> // Handle empty state
//    )}
//  </div>

//  <Button type='button' variant='destructive' onClick={() => remove()}>
//    Remove all
//  </Button>
// </div>
