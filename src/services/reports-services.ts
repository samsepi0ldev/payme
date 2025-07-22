import { asc, desc, eq, sql } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/expo-sqlite'
import { openDatabaseSync } from 'expo-sqlite'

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

  // const paymentsByDebt = db.$with('payment_by_debt').as(
  //   db
  //     .select({
  //       debtId: schema.payments.debtId,
  //       totalPaid: sql<number>`SUM(${schema.payments.amount})`,
  //     })
  //     .from(schema.payments)
  //     .groupBy(schema.payments.debtId)
  // )
  // const result = await db
  //   .with(paymentsByDebt)
  //   .select({
  //     totalPending: sql<number>`SUM(
  //       CASE
  //         WHEN ${paymentsByDebt.totalPaid} IS NULL THEN ${schema.debts.amount}
  //         WHEN ${schema.debts.amount} - ${paymentsByDebt.totalPaid} > 0 THEN ${schema.debts.amount} - ${paymentsByDebt.totalPaid}
  //         ELSE 0
  //       END
  //   )`,
  //   })
  //   .from(schema.debts)
  //   .leftJoin(paymentsByDebt, eq(schema.debts.id, paymentsByDebt.debtId))

  // const outstandingDebts = result[0]?.totalPending ?? 0
  // console.log(result)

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
      color: randomColorHex(),
    },
    {
      label: 'Total pendente',
      value: totalPending,
      color: randomColorHex(),
    },
  ]

  const dividerStrip = [biggestDebt[0].amount, smallerDebt[0].amount]
  return {
    reports,
    dividerStrip,
    totalDebts: allDebts[0].total,
  }
}
