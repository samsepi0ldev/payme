import { relations, sql } from "drizzle-orm"
import { int, sqliteTable, text } from "drizzle-orm/sqlite-core"

import { debts } from "./debt"

export const customers = sqliteTable("customers", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  createdAt: int('created_at', { mode: 'timestamp' }).default(sql`(strftime('%s','now'))`)
})

export const customerRelations = relations(customers, ({ many }) => ({
  debts: many(debts),
}))
