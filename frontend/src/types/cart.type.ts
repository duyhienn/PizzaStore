import { MenuItemIngredient, MenuItemResponse } from '@/types/menuItem.type'

export interface CartItem {
  id: number
  menu_item_id: number
  size_id: number
  quantity: number
  ingredients: MenuItemIngredient[]
  menu_item: MenuItemResponse
}
