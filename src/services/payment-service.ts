import { drizzle } from 'drizzle-orm/expo-sqlite'
import { openDatabaseSync } from 'expo-sqlite'

import type { PaymentsType } from '../features/debits/types'
import * as schema from '../infra/database/schemas'

const expo = openDatabaseSync('db.db')
const db = drizzle(expo, { schema })

export async function createPayment({
  amount,
  debtId,
}: Omit<PaymentsType, 'id' | 'paidAt'>) {
  const currentPaidDate = new Date()
  const [payment] = await db
    .insert(schema.payments)
    .values({
      amount,
      debtId,
      paidAt: currentPaidDate,
    })
    .returning()

  return payment
}
