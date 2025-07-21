import { int, real, sqliteTable } from 'drizzle-orm/sqlite-core'
import { debts } from './debt'

export const payments = sqliteTable('payments', {
  id: int('id').primaryKey({ autoIncrement: true }),
  debtId: int('debt_id').references(() => debts.id),
  amount: real('amount').notNull(),
  paidAt: int('paid_at', { mode: 'timestamp' }),
})
