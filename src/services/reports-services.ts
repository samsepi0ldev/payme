import { endOfMonth, startOfMonth } from 'date-fns'
import { and, asc, desc, gte, lte, sql } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/expo-sqlite'
import { openDatabaseSync } from 'expo-sqlite'
import colors from 'tailwindcss/colors'
import * as schema from '../infra/database/schemas'

const expo = openDatabaseSync('db.db')
const db = drizzle(expo, { schema })

export async function getReports(date: Date) {
  const startMonth = startOfMonth(date)
  const endMonth = endOfMonth(date)

  const allDebts = await db
    .select({ total: sql<number>`SUM(${schema.debts.amount})` })
    .from(schema.debts)
    .where(
      and(
        gte(schema.debts.createdAt, startMonth),
        lte(schema.debts.createdAt, endMonth)
      )
    )

  const allPayments = await db
    .select({ total: sql<number>`SUM(${schema.payments.amount})` })
    .from(schema.payments)
    .where(
      and(
        gte(schema.payments.paidAt, startMonth),
        lte(schema.payments.paidAt, endMonth)
      )
    )

  const biggestDebt = await db
    .select()
    .from(schema.debts)
    .orderBy(desc(schema.debts.amount))
    .where(
      and(
        gte(schema.debts.createdAt, startMonth),
        lte(schema.debts.createdAt, endMonth)
      )
    )
    .limit(1)

  const smallerDebt = await db
    .select()
    .from(schema.debts)
    .orderBy(asc(schema.debts.amount))
    .where(
      and(
        gte(schema.debts.createdAt, startMonth),
        lte(schema.debts.createdAt, endMonth)
      )
    )
    .limit(1)

  const totalPending = allDebts[0].total - allPayments[0].total

  const reports = [
    {
      label: 'Total pago',
      value: allPayments[0].total,
      color: colors.green[500],
    },
    {
      label: 'Total pendente',
      value: totalPending,
      color: colors.yellow[500],
    },
  ]

  const dividerStrip = [biggestDebt[0].amount, smallerDebt[0].amount]
  return {
    reports,
    dividerStrip,
    totalDebts: allDebts[0].total,
  }
}
