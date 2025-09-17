import axios, { AxiosError } from 'axios'
import config from '@/constants/config'
import HttpStatusCode from '@/constants/httpStatusCode.enum'
import { ErrorResponse } from '@/types/utils.type'
import { MenuItemIngredient, MenuItemResponse } from '@/types/menuItem.type'
import { CartItem } from '@/types/cart.type'

export function isAxiosError<T>(error: unknown): error is AxiosError<T> {
  return axios.isAxiosError(error)
}

export function isAxiosUnprocessableEntityError<FormError>(error: unknown): error is AxiosError<FormError> {
  return isAxiosError(error) && error.response?.status === HttpStatusCode.UnprocessableEntity
}
export function isAxiosUnauthorizedError<UnauthorizedError>(error: unknown): error is AxiosError<UnauthorizedError> {
  return isAxiosError(error) && error.response?.status === HttpStatusCode.Unauthorized
}
export function isAxiosExpiredTokenError<UnauthorizedError>(error: unknown): error is AxiosError<UnauthorizedError> {
  return (
    isAxiosUnauthorizedError<ErrorResponse<{ name: string; message: string }>>(error) &&
    error.response?.data.data?.name === 'EXPIRED_TOKEN'
  )
}

export function formatCurrency(currency: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency', // Chỉ định kiểu là tiền tệ
    currency: 'USD', // Định dạng theo tiền tệ USD
    minimumFractionDigits: 2, // Đảm bảo có 2 chữ số thập phân
    maximumFractionDigits: 2 // Đảm bảo không có nhiều hơn 2 chữ số thập phân
  }).format(currency)
}

export function formatNumbertoSocialStyle(value: number) {
  return Intl.NumberFormat('en', {
    notation: 'compact',
    maximumFractionDigits: 1
  })
    .format(value)
    .replace(',', '.')
    .toLowerCase()
}

export const rateSale = (original: number, sale: number) => Math.round(((original - sale) / original) * 100) + '%'

const removeSpecialCharacter = (str: string) => {
  // eslint-disable-next-line no-useless-escape
  return str.replace(/!|@|%|\^|\*|\(|\)|\+|\=|\<|\>|\?|\/|,|\.|\:|\;|\'|\"|\&|\#|\[|\]|~|\$|_|`|-|{|}|\||\\/g, '')
}

// export const removeBakcSpaceCharacter = (str: string)

export const generateNameId = ({ name, id }: { name: string; id: string }) => {
  return removeSpecialCharacter(name).replace(/\s/g, '-') + `-i-${id}`
}

export const getIdFromNameId = (nameId: string) => {
  const arr = nameId.split('-i-')
  return arr[arr.length - 1]
}

export const getAvatarUrl = (avatarName?: string) => {
  return avatarName ? `${config.baseURL}images/${avatarName}` : ''
}
export const getSizeNameBySizeId = (menuItem: MenuItemResponse, sizeId: string | null): string => {
  return menuItem?.menu_item_size.find((size) => size.size_id.toString() === sizeId?.toString())?.size.name || ''
}

export const getPriceBySizeIdOrBasePrice = (menuItem: MenuItemResponse, sizeId: string | null): number => {
  // Nếu không có sizeId, trả về giá mặc định của menuItem
  if (!sizeId) return menuItem?.price || 0

  // Tìm kiếm kích thước theo sizeId trong menu_item_size
  const size = menuItem?.menu_item_size?.find((item) => item.size_id?.toString() === sizeId)

  // Nếu tìm thấy kích thước phù hợp, trả về giá của nó, nếu không trả về giá mặc định
  return size ? size.price : menuItem?.price || 0
}

export const getPriceByIngredients = (ingredients: MenuItemIngredient[]): number => {
  if (ingredients.length === 0) return 0
  return ingredients.reduce((acc, ingredient) => acc + ingredient.price, 0)
}

export const getPriceByEachCartItem = (cartItem: CartItem): number => {
  return (
    getPriceBySizeIdOrBasePrice(cartItem.menu_item, cartItem?.size_id != null ? cartItem?.size_id.toString() : null) +
    getPriceByIngredients(cartItem.ingredients)
  )
}

export function GMTToLocalStingTime(GMTTime: any) {
  const date = GMTTime ? new Date(GMTTime) : new Date()

  // Đảm bảo sử dụng phương thức toLocaleString để trả về thời gian địa phương
  return date.toLocaleString('en-GB', {
    // 'en-GB' để định dạng ngày/tháng/năm
    timeZone: 'Asia/Ho_Chi_Minh', // Múi giờ Việt Nam, bạn có thể thay đổi nếu cần
    hour12: false,
    day: '2-digit', // Hiển thị ngày 2 chữ số
    month: 'short', // Tháng dạng rút gọn (Jan, Feb, ...)
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

export function getBadgeColorByOrderStatus(orderStatus: string) {
  switch (orderStatus) {
    case 'pending':
      return 'bg-gray-500'
    case 'confirmed':
      return 'bg-sky-500 hover:bg-sky-600'
    case 'shipping':
      return 'bg-orange-500 hover:bg-orange-600'
    case 'completed':
      return 'bg-green-500 hover:bg-green-600'
    default:
      return 'bg-red-500 hover:bg-red-600'
  }
}
