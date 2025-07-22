import type { CustomerType } from '../customers/types'

export type PaymentsType = {
  amount: number
  id: number
  debtId: number
  paidAt: Date
}

export type DebtType = {
  amount: number
  createdAt: Date
  customerId: number
  description: string
  id: number
  payments: PaymentsType[]
  customer: CustomerType
}