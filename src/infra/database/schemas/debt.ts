import { int, real, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import { customers } from './customer'

export const debts = sqliteTable('debts', {
  id: int('id').primaryKey({ autoIncrement: true }),
  description: text('description').notNull(),
  amount: real('amount').notNull(),
  customerId: int('customer_id')
    .references(() => customers.id)
    .notNull(),
  createdAt: int('created_at', { mode: 'timestamp' }),
})
