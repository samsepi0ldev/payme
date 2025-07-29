import { asc, desc, eq, sql } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/expo-sqlite'
import { openDatabaseSync } from 'expo-sqlite'
import colors from 'tailwindcss/colors'
import * as schema from '../infra/database/schemas'
import { randomColorHex } from '../shared/utils/random-color'

const expo = openDatabaseSync('db.db')
const db = drizzle(expo, { schema })

export async function getReports() {
  const allDebts = await db
    .select({ total: sql<number>`SUM(${schema.debts.amount})` })
    .from(schema.debts)
  const allPayments = await db
    .select({ total: sql<number>`SUM(${schema.payments.amount})` })
    .from(schema.payments)

  const biggestDebt = await db
    .select()
    .from(schema.debts)
    .orderBy(desc(schema.debts.amount))
    .limit(1)
  const smallerDebt = await db
    .select()
    .from(schema.debts)
    .orderBy(asc(schema.debts.amount))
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
