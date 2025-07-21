import { sql } from 'drizzle-orm'
import { int, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const customers = sqliteTable('customers', {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  createdAt: int('created_at', { mode: 'timestamp' }).default(
    sql`(strftime('%s','now'))`
  ),
})
