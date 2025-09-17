export interface Order {
  id: number
  user_id: number
  order_status: string
  name: string
  phone: string
  total_amount: number
  shipping_address: string
  is_paid: boolean
  stripe_session_id: string | null
  created_at: string // ISO Date string
  updated_at: string // ISO Date string
  order_items: OrderItem[]
}

export interface OrderItem {
  id: number
  order_id: number
  menu_item_id: number
  size: Size | null
  ingredients: Ingredient[]
  image: string
  quantity: number
  price: number
}

export interface Ingredient {
  id: number
  menu_item_id: number
  ingredient_id: number
  price: number
  ingredient: {
    id: number
    name: string
    image: string
  }
}

export interface Size {
  size_id: number
  size_name: string
  price: number
}
