import { Order } from '@/types/order.type'
import { SuccessResponse } from '@/types/utils.type'
import http from '@/utils/http'

const paymentApi = {
  createCheckoutSession() {
    return http.post<SuccessResponse<{ clientSecret: string }>>('stripe/checkout')
  },

  createCheckoutCOD(body: { name: string; phone: string; shipping_address: string; total_amount: number }) {
    return http.post<SuccessResponse<Order>>('checkout/cod', body)
  },

  getCheckoutSessionStatus(sessionId: string) {
    return http.post<SuccessResponse>('stripe/checkout/status', { session_id: sessionId })
  }
}

export default paymentApi
