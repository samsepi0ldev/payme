import { eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/expo-sqlite'
import { openDatabaseSync } from 'expo-sqlite'

import type { DebtType } from '../features/debits/types'
import * as schema from '../infra/database/schemas'

const expo = openDatabaseSync('db.db')
const db = drizzle(expo, { schema })

export async function getDebts() {
  const response = await db.query.debts.findMany({
    with: {
      customer: true,
      payments: true,
    },
    orderBy: (debt, { desc }) => [desc(debt.createdAt)],
  })
  const debts = response.map(debt => {
    const totalPayment = debt.payments.reduce(
      (acc, payment) => acc + payment.amount,
      0
    )
    return {
      ...debt,
      amount: debt.amount - totalPayment,
    }
  })
  const debitInProgress = debts.filter(debit => debit.amount > 0)
  return debitInProgress
}

export async function getDebtById({ id }: { id: number }) {
  const debit = await db.query.debts.findFirst({
    where: (debts, { eq }) => eq(debts.id, Number(id)),
    with: {
      payments: true,
      customer: true,
    },
  })
  const totalPayments = debit.payments.reduce(
    (acc, payment) => acc + payment.amount,
    0
  )
  return {
    ...debit,
    payment: totalPayments,
  }
}

export async function createDebit({
  amount,
  createdAt,
  customerId,
  description,
}: Omit<DebtType, 'id' | 'payments' | 'customer'>) {
  const response = await db
    .insert(schema.debts)
    .values({
      amount,
      customerId,
      description,
      createdAt,
    })
    .returning()
  return response[0].id
}

export async function updateDebit({
  amount,
  createdAt,
  description,
  id,
}: Omit<DebtType, 'customerId' | 'payments' | 'customer'>) {
  const response = await db
    .update(schema.debts)
    .set({
      amount,
      createdAt,
      description,
    })
    .where(eq(schema.debts.id, id))
    .returning()
  return response[0].id
}

export async function deleteDebit({ id }: { id: number }) {
  await db.delete(schema.payments).where(eq(schema.payments.debtId, id))
  await db.delete(schema.debts).where(eq(schema.debts.id, id))
}
