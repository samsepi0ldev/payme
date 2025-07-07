import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import colors from 'tailwindcss/colors'
import { useRouter } from 'expo-router'
import Animated, { useAnimatedScrollHandler, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { useQuery } from '@tanstack/react-query'

import { FloatActionButton } from '../../components/float-action-button'
import { Wrapper } from '../../components/wrapper'
import { EmptyData } from '../../components/empty-data'
import { ListData } from '../../components/list-data'
import { Card } from '../../components/card'
import { useDatabase } from '../../infra/database/db'
import { useRefreshOnFocus } from '../../hooks/use-refresh-on-focus'
import { useDebts } from '../../features/debits/api/queries'

const FlashListAnimated = Animated.createAnimatedComponent(ListData)

export default function Home() {
  const route = useRouter()
  const { db } = useDatabase()
  const { isPending, error, data, refetch, isFetching } = useDebts()

  // async function getAllDebits () {
  //   const response = await db.query.debts.findMany({
  //     with: {
  //       customer: true,
  //       payments: true
  //     }
  //   })
  //   const debts = response.map((debt) => {
  //     const totalPayment = debt.payments.reduce((acc, payment) => acc + payment.amount, 0)
  //     return {
  //       ...debt,
  //       amount: debt.amount - totalPayment
  //     }
  //   })
  //   const debitInProgress = debts.filter(debit => debit.amount > 0)
  //   return debitInProgress
  // }

  // const { isPending, error, data, refetch, isFetching } = useQuery({
  //   queryKey: ['debts'],
  //   queryFn: getAllDebits
  // })

  useRefreshOnFocus(refetch)

  const translateY = useSharedValue(0)
  const lastScrollY = useSharedValue(0)

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      const currentScrollY = event.contentOffset.y

      if (currentScrollY > lastScrollY.value && currentScrollY > 10) {
        translateY.value = withTiming(200, { duration: 400 })
      } else if (currentScrollY < lastScrollY.value) {
        translateY.value = withTiming(0)
      }
      lastScrollY.value = currentScrollY
    }
  })

  const animatedViewScroller = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }]
  }))

  return (
    <Wrapper>
      <View className='h-14 flex-row items-center justify-between px-4'>
        <View className='flex-row items-center gap-2'>
          <Text className='text-2xl text-zinc-100'>Devedores</Text>
          {(isPending || isFetching) && <ActivityIndicator size={'small'} color={colors.violet[500]} />}
        </View>
        <View className='flex-row items-center'>
          <TouchableOpacity
            onPress={() => route.push('/search')}
            className='size-12 items-center justify-center'>
            <MaterialIcons name='search' size={24} color={colors.zinc[100]} />
          </TouchableOpacity>
          <TouchableOpacity className='size-12 items-center justify-center'>
            <MaterialIcons name='more-vert' color={colors.zinc[100]} size={24} />
          </TouchableOpacity>
        </View>
      </View>

      {data?.length > 0 && (
        <FlashListAnimated
        data={data}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => route.push(`/sale/${item.id}`)}>
            <Card data={{
              name: item.customer.name,
              amount: item.amount,
              description: item.description,
              createdAt: item.createdAt
            }} />
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
        onScroll={scrollHandler}
        ListEmptyComponent={
          <EmptyData
            description='Adicione um novo devedor para ve-lo nesta lista'
            title='Lista vazia'
          />
        }
      />
      )}
      <Animated.View style={animatedViewScroller} className='h-20 bg-zinc-900 absolute left-0 right-0 bottom-0 items-center justify-center'>
        <View className='flex-row gap-2 items-end'>
          <Text className='text-lg font-bold text-white'>Total:</Text>
          <Text className='text-2xl font-bold text-violet-500'>R$ 00,00</Text>
        </View>
        <FloatActionButton />
      </Animated.View>
    </Wrapper>
  )
}