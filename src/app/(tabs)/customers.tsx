import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { useQuery } from '@tanstack/react-query'
import { useRouter } from 'expo-router'

import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'
import colors from 'tailwindcss/colors'

import { useDatabase } from '../../infra/database/db'
import { Card } from '../../shared/components/card'
import { EmptyData } from '../../shared/components/empty-data'
import { ListData } from '../../shared/components/list-data'
import { Skeleton } from '../../shared/components/skeleton'
import { Wrapper } from '../../shared/components/wrapper'
import { useRefreshOnFocus } from '../../shared/hooks/use-refresh-on-focus'

export default function Customers() {
  const { db } = useDatabase()
  const route = useRouter()

  async function getAllCustomers() {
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
          acc +
          debit.payments.reduce((acc, payment) => acc + payment.amount, 0),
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

  const { isPending, error, data, refetch, isFetching, isLoading } = useQuery({
    queryKey: ['customers'],
    queryFn: getAllCustomers,
  })

  useRefreshOnFocus(refetch)

  return (
    <Wrapper>
      <View className="h-16 flex-row items-center justify-between px-4">
        <View className="flex-row items-center gap-2">
          <Text className="text-2xl text-zinc-100">Clientes</Text>
          {(isPending || isFetching) && (
            <ActivityIndicator size={'small'} color={colors.violet[500]} />
          )}
        </View>
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => route.push('/search')}
            className="size-12 items-center justify-center"
          >
            <MaterialIcons name="search" size={24} color={colors.white} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => route.push('/settings')}
            className="size-12 items-center justify-center"
          >
            <MaterialIcons name="settings" size={24} color={colors.zinc[100]} />
          </TouchableOpacity>
        </View>
      </View>
      {isLoading && (
        <View className="gap-4 px-4">
          {Array.from({ length: 20 }, (_, i) => (
            <Skeleton radius={20} key={i.toString()} height={96} />
          ))}
        </View>
      )}
      <ListData
        data={data}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => route.push(`/customer/${item.id}`)}>
            <Card data={item} />
          </TouchableOpacity>
        )}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <EmptyData
            description="Adicione um novo devedor para ve-lo nesta lista"
            title="Lista vazia"
          />
        }
      />
    </Wrapper>
  )
}
