import { eq, sql } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/expo-sqlite'
import { openDatabaseSync } from 'expo-sqlite'
import type { CustomerType } from '../features/customers/types'
import type { DebtType } from '../features/debits/types'
import * as schema from '../infra/database/schemas'

const expo = openDatabaseSync('db.db')
const db = drizzle(expo, { schema })

export async function getCustomers() {
  const response = await db.query.customers.findMany({
    with: {
      debts: {
        with: {
          payments: true,
        },
      },
    },
  })
  const customers = response.map(customer => {
    const totalDebits = customer.debts.reduce(
      (acc, debit) => acc + debit.amount,
      0
    )
    const totalPayments = customer.debts.reduce(
      (acc, debit) =>
        acc + debit.payments.reduce((acc, payment) => acc + payment.amount, 0),
      0
    )

    const debt = totalDebits - totalPayments
    return {
      ...customer,
      debt,
    }
  })
  return customers
}

type Transaction = {
  type: 'debit' | 'payment'
  amount: number
  date: string
}

export async function getCustomerById({ id }: { id: number }) {
  const debtsFromCustomer = db.$with('all_debts_from_customer').as(
    db
      .select({
        id: schema.debts.id,
        amount: schema.debts.amount,
        createdAt: schema.debts.createdAt,
      })
      .from(schema.debts)
      .where(eq(schema.debts.customerId, id))
  )
  const paymentsFromDebts = db.$with('payments_from_debts').as(
    db
      .select({
        amount: schema.payments.amount,
        createdAt: schema.payments.paidAt,
      })
      .from(schema.payments)
      .innerJoin(
        debtsFromCustomer,
        eq(schema.payments.debtId, debtsFromCustomer.id)
      )
  )

  const debts = await db
    .with(debtsFromCustomer)
    .select({
      type: sql`'debit'`.as('type'),
      amount: debtsFromCustomer.amount,
      date: debtsFromCustomer.createdAt,
    })
    .from(debtsFromCustomer)

  const payments = await db
    .with(debtsFromCustomer, paymentsFromDebts)
    .select({
      type: sql`'payment'`.as('type'),
      amount: paymentsFromDebts.amount,
      date: paymentsFromDebts.createdAt,
    })
    .from(paymentsFromDebts)

  const transactions: Transaction[] = [...debts, ...payments].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  )

  const [summary] = await db
    .with(debtsFromCustomer, paymentsFromDebts)
    .select({
      debts:
        sql<number>`(SELECT SUM(amount) FROM ${debtsFromCustomer})`.mapWith(
          Number
        ),
      payments:
        sql<number>`(SELECT SUM(amount) FROM ${paymentsFromDebts})`.mapWith(
          Number
        ),
    })
    .from(debtsFromCustomer)
    .limit(1)

  const remaining = (summary?.debts ?? 0) - (summary?.payments ?? 0)

  const [customer] = await db
    .select()
    .from(schema.customers)
    .where(eq(schema.customers.id, id))

  console.log(transactions)

  return {
    ...customer,
    summary: {
      ...summary,
      remaining,
      transactions,
    },
  }
}

export async function createCustomer({
  name,
}: Omit<CustomerType, 'id' | 'createdAt'>) {
  const response = await db
    .insert(schema.customers)
    .values({
      name,
    })
    .returning()
  return response[0].id
}

export async function updateCustomer({
  id,
  name,
}: Omit<CustomerType, 'createdAt'>) {
  const response = await db
    .update(schema.customers)
    .set({
      name,
    })
    .where(eq(schema.customers.id, id))
    .returning()
  return response[0].id
}

export async function deleteCustomer({ id }: { id: number }) {
  await db.delete(schema.debts).where(eq(schema.debts.customerId, id))
  await db.delete(schema.customers).where(eq(schema.customers.id, id))
}
