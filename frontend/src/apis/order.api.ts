import { Order } from '@/types/order.type'
import { SuccessResponse } from '@/types/utils.type'
import http from '@/utils/http'

const orderApi = {
  getAdminOrders() {
    return http.get<SuccessResponse<Order[]>>('admin/orders')
  },

  getOrder(orderId: string) {
    return http.get<SuccessResponse<Order>>(`orders/${orderId}`)
  },

  getOrders() {
    return http.get<SuccessResponse<Order[]>>('orders')
  },

  updateOrderStatus(orderId: string, newStatus: string) {
    return http.post<SuccessResponse<Order>>(`admin/orders/${orderId}`, { order_status: newStatus, _method: 'PUT' })
  },

  markAsReceived(orderId: string) {
    return http.post<SuccessResponse<Order>>(`user/orders/${orderId}/mark-as-received`, { _method: 'PUT' })
  }
}

export default orderApi
