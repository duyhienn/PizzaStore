import { Category } from '@/types/category.type'

export interface MenuItemResponse {
  id: number
  name: string
  description: string
  image: string
  category_id: number
  is_active: boolean
  price: number
  category: Category
  menu_item_size: MenuItemSize[]
  menu_item_ingredient: MenuItemIngredient[]
}

export interface MenuItemSize {
  id: number
  menu_item_id: number
  size_id: string
  price: number
  size: Size
}

export interface MenuItemIngredient {
  id: number
  menu_item_id: number
  ingredient_id: number
  price: number
  ingredient: Ingredient
}

export interface Ingredient {
  id: number
  name: string
  image: string
  created_at: string
  updated_at: string
}

export interface Size {
  id: number
  name: string
}
