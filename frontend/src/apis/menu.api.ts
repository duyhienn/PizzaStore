import { MenuItemResponse } from '@/types/menuItem.type'
import { SuccessResponse } from '@/types/utils.type'
import http from '@/utils/http'

const menuItemApi = {
  getAllMenuItem() {
    return http.get<SuccessResponse<MenuItemResponse[]>>('menus')
  },
  getMenuItemById(id: string) {
    return http.get<SuccessResponse<MenuItemResponse>>(`menus/${id}`)
  },

  addMenuItem(body: FormData) {
    return http.post<SuccessResponse<MenuItemResponse>>('menus', body, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },

  editMenuItemMutation(body: FormData, id: string) {
    return http.post<SuccessResponse<MenuItemResponse>>(`menus/${id}`, body, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },

  updateMenuItemStatus(id: string, status: string) {
    return http.post<SuccessResponse<MenuItemResponse>>(`menus/${id}/status`, { status, _method: 'PUT' })
  },

  deleteMenuItem(id: string) {
    return http.delete<SuccessResponse<null>>(`menus/${id}`)
  },

  addMenuItemSizes(id: string, sizes: { size_id: string; name: string; price: number }[]) {
    return http.post<SuccessResponse<MenuItemResponse>>(`/menus/${id}/sizes`, { sizes })
  },

  editMenuItemSize(id: string, idMenuItemmSize: string, body: { price: number }) {
    return http.put<SuccessResponse<MenuItemResponse>>(`/menus/${id}/sizes/${idMenuItemmSize}`, body)
  },

  deleteMenuItemSize(id: string, idMenuItemmSize: string) {
    return http.delete<SuccessResponse<null>>(`/menus/${id}/sizes/${idMenuItemmSize}`)
  },

  addMenuItemIngredients(id: string, ingredients: { ingredient_id: string; price: number }[]) {
    return http.post<SuccessResponse<MenuItemResponse>>(`/menus/${id}/ingredients`, { ingredients })
  },

  editMenuItemIngredient(id: string, idMenuItemIngredient: string, body: { price: number }) {
    return http.put<SuccessResponse<MenuItemResponse>>(`/menus/${id}/ingredients/${idMenuItemIngredient}`, body)
  },

  deleteMenuItemIngredient(id: string, idMenuItemIngredient: string) {
    return http.delete<SuccessResponse<null>>(`/menus/${id}/ingredients/${idMenuItemIngredient}`)
  }
}

export default menuItemApi
