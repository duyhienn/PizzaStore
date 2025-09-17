export interface SuccessResponse<Data = any> {
  message: string
  statusCode: number
  data: Data
}
export interface ErrorResponse<Data = any> {
  message: string
  statusCode: number
  data?: Data
  errors?: Data
}

export type NoUndefinedField<T> = {
  [P in keyof T]-?: NoUndefinedField<NonNullable<T[P]>>
}
