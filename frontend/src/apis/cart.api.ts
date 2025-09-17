import { CartItem } from '@/types/cart.type'
import { MenuItemIngredient } from '@/types/menuItem.type'
import { SuccessResponse } from '@/types/utils.type'
import http from '@/utils/http'

const cartApi = {
  addToCart(body: { menu_item_id: number; quantity: number; size_id: string; ingredients: MenuItemIngredient[] }) {
    return http.post<SuccessResponse<CartItem>>('cart-items', body)
  },

  getCart() {
    return http.get<SuccessResponse<CartItem[]>>('cart-items')
  },

  updateQuantityCart(body: { menu_item_id: number; quantity: number }) {
    return http.put<SuccessResponse<CartItem>>(`cart-items`, { ...body, _method: 'PUT' })
  },

  updateCartFull(body: { menu_item_id: number; size_id: string; ingredients: MenuItemIngredient[] }) {
    return http.put<SuccessResponse<CartItem>>(`cart-items/full`, { ...body, _method: 'PUT' })
  },

  removeCart(id: string | number) {
    return http.delete<SuccessResponse<CartItem>>(`cart-items/${id}`)
  }
}

export default cartApi
