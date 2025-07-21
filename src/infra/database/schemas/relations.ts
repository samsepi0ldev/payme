import { relations } from 'drizzle-orm'
import { customers } from './customer'
import { debts } from './debt'
import { payments } from './payment'

export const debtRelations = relations(debts, ({ one, many }) => ({
  customer: one(customers, {
    fields: [debts.customerId],
    references: [customers.id],
  }),
  payments: many(payments),
}))

export const paymentRelations = relations(payments, ({ one }) => ({
  debt: one(debts, {
    fields: [payments.debtId],
    references: [debts.id],
  }),
}))

export const customerRelations = relations(customers, ({ many }) => ({
  debts: many(debts),
}))
