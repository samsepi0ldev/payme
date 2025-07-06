import colors from 'tailwindcss/colors'
import React from 'react'
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { useRouter } from 'expo-router'
import { useQuery } from '@tanstack/react-query'

import { Card } from '../../components/card'
import { Wrapper } from '../../components/wrapper'
import { EmptyData } from '../../components/empty-data'
import { ListData } from '../../components/list-data'
import { useDatabase } from '../../infra/database/db'
import { useRefreshOnFocus } from '../../hooks/use-refresh-on-focus'

export default function Customers() {
  const { db } = useDatabase()
  const route = useRouter()

  async function getAllCustomers () {
    const response = await db.query.customers.findMany({
      with: {
        debts: {
          with: {
            payments: true
          }
        }
      }
    })
    const customers = response.map((customer) => {
      const totalDebits = customer.debts.reduce((acc, debit) => acc + debit.amount, 0)
      const totalPayments = customer.debts.reduce((acc, debit) =>
        acc + 
        debit.payments.reduce((acc, payment) => acc + payment.amount, 0)
      , 0)
    
      const debt = totalDebits - totalPayments
      return {
        ...customer,
        debt
      }
    })
    return customers
  }

  const { isPending, error, data, refetch, isFetching } = useQuery({
    queryKey: ['customers'],
    queryFn: getAllCustomers
  })

  useRefreshOnFocus(refetch)

  return (
    <Wrapper>
      <View className='h-14 flex-row items-center justify-between px-4'>
        <View className='flex-row items-center gap-2'>
          <Text className='text-2xl text-zinc-100'>Clientes</Text>
          {(isPending || isFetching) && <ActivityIndicator size={'small'} color={colors.violet[500]} />}
        </View>
        <View className='flex-row items-center'>
          <TouchableOpacity
            onPress={() => route.push('/search')}
            className='size-12 items-center justify-center'>
            <MaterialIcons name='search' size={24} color={colors.white} />
          </TouchableOpacity>
          <TouchableOpacity className='size-12 items-center justify-center'>
            <MaterialIcons name='more-vert' size={24} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>
      <ListData
        data={data}
        renderItem={({ item }) => <Card data={item} />}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <EmptyData
            description='Adicione um novo devedor para ve-lo nesta lista'
            title='Lista vazia'
          />
        }
      />
    </Wrapper>
  )
}