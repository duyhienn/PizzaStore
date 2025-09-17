import * as yup from 'yup'

export const menuItemSchema = yup.object().shape({
  name: yup.string().required('Name is required'),
  description: yup.string().nullable(),
  category_id: yup.string().required('Category is required'),
  is_active: yup.boolean().required('Status is required'),
  price: yup.number().nullable('Price is required'),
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

export const sizesSchema = yup.object().shape({
  sizes: yup.array().of(
    yup.object().shape({
      size_id: yup.string().required('Size is required'),
      name: yup.string().required('Name is required'),
      price: yup.number().required('Price is required').min(0, 'Price must be positive')
    })
  )
})

export const ingredientsSchema = yup.object().shape({
  ingredients: yup.array().of(
    yup.object().shape({
      ingredient_id: yup.string().required('Ingredient is required'),
      price: yup.number().required('Price is required').min(0, 'Price must be positive')
    })
  )
})

export type MenuItemFormValues = yup.InferType<typeof menuItemSchema>
export type SizesFormValues = yup.InferType<typeof sizesSchema>
export type IngredientsFormValues = yup.InferType<typeof ingredientsSchema>
