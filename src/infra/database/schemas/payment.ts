import { relations, sql, } from "drizzle-orm"
import { int, real, sqliteTable, text } from "drizzle-orm/sqlite-core"
import { debts } from "./debt"

export const payments = sqliteTable('payments', {
  id: int('id').primaryKey({ autoIncrement: true }),
  debtId: int('debt_id').references(() => debts.id),
  amount: real('amount').notNull(),
  paidAt: int('paid_at', { mode: 'timestamp' })
})

export const paymentRelations = relations(payments, ({ one }) => ({
  debt: one(debts, {
    fields: [payments.debtId],
    references: [debts.id]
  })
}))
