import { MenuItemResponse } from '@/types/menuItem.type'

export interface Category {
  id: string
  name: string
  menu_items: MenuItemResponse[]
}
