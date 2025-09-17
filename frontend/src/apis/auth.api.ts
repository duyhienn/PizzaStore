import { AuthResponse } from '@/types/auth.type'
import { SuccessResponse } from '@/types/utils.type'
import http from '@/utils/http'

export const URL_LOGIN = 'auth/login'
export const URl_REGISTER = 'auth/register'
export const URL_LOGOUT = 'auth/logout'
export const URL_REFRESH_TOKEN = 'auth/refresh'
export const URL_AUTH_CALLBACK_GOOGLE = 'auth/callback/google'

const authApi = {
  register(body: { email: string; password: string; password_confirmation: string }) {
    return http.post<AuthResponse>(URl_REGISTER, body)
  },
  login(body: { email: string; password: string }) {
    return http.post<AuthResponse>(URL_LOGIN, body)
  },
  logout(body: { refresh_token: string }) {
    return http.post(URL_LOGOUT, body)
  },
  loginGoogle() {
    return http.get<SuccessResponse<{ url: string }>>('auth/google/url')
  },
  loginGoogleCallback(params: unknown) {
    return http.get<AuthResponse>('auth/callback/google', {
      params
    })
  }
}

export default authApi
