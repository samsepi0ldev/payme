import { drizzle } from 'drizzle-orm/expo-sqlite'
import { openDatabaseSync } from 'expo-sqlite'

import * as schema from '../infra/database/schemas'

const expo = openDatabaseSync('db.db')
const db = drizzle(expo, { schema })

const search = {
  customer: getCustomersByName,
  date: getDate,
  sale: getDebtsStatus,
}

export async function searchDataService(params: string) {
  const [value, key] = params.split(':')
  const response = await search[key](value)
  const mapperData = response.map(d => ({ ...d, key }))

  return mapperData
}

async function getDate(date: string) {}

export async function getDebtsStatus(status: string) {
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
  const debitInProgress = debts.filter(debt => debt.amount > 0)
  const salesPaid = debts.filter(debt => debt.amount === 0)

  return status === 'paid' ? salesPaid : debitInProgress
}

async function getCustomersByName(name: string) {
  const response = await db.query.customers.findMany({
    where: (data, { like }) => like(data.name, `%${name}%`),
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
