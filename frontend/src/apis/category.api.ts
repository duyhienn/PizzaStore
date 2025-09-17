import { Category } from '@/types/category.type'
import { Ingredient, Size } from '@/types/menuItem.type'
import { SuccessResponse } from '@/types/utils.type'
import http from '@/utils/http'

const categoryApi = {
  getAllCategory() {
    return http.get<SuccessResponse<Category[]>>('categories')
  },
  getCategoryById(id: string) {
    return http.get<SuccessResponse<Category>>(`categories/${id}`)
  },
  addCategory(body: { name: string }) {
    return http.post<SuccessResponse<Category>>('categories', body)
  },
  editCategory(id: string, body: { name: string }) {
    return http.put<SuccessResponse<Category>>(`categories/${id}`, body)
  },
  deleteCategory(id: string) {
    return http.delete<SuccessResponse<Category>>(`categories/${id}`)
  },

  // Size
  getSize() {
    return http.get<SuccessResponse<Size[]>>('sizes')
  },
  deleteSize(id: string) {
    return http.delete<SuccessResponse<Size>>(`sizes/${id}`)
  },

  // Ingredient
  getIngredients() {
    return http.get<SuccessResponse<Ingredient[]>>('ingredients')
  },

  getIngredientById(id: string) {
    return http.get<SuccessResponse<Ingredient>>(`ingredients/${id}`)
  },

  addIngredient(body: FormData) {
    return http.post<SuccessResponse<Ingredient>>('ingredients', body, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },

  editIngredient(body: FormData, id: string) {
    return http.post<SuccessResponse<Ingredient>>(`ingredients/${id}`, body, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },

  deleteIngredient(id: string) {
    return http.delete<SuccessResponse<Ingredient>>(`ingredients/${id}`)
  },
  // Size
  addSize(body: { name: string }) {
    return http.post<SuccessResponse<Size>>('sizes', body)
  },

  editSize(id: string, body: { name: string }) {
    return http.post<SuccessResponse<Size>>(`sizes/${id}`, { ...body, _method: 'PUT' })
  },

  getSizeById(id: string) {
    return http.get<SuccessResponse<Size>>(`sizes/${id}`)
  }
}

export default categoryApi
