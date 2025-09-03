import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { useRouter } from 'expo-router'
import { useCallback, useState } from 'react'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import colors from 'tailwindcss/colors'
import { useDebts, useGetDebtsPending } from '../../features/debts/api/queries'
import { Card } from '../../shared/components/card'
import {
  DropdownContent,
  DropdownMenuRoot,
  DropdownTrigger,
} from '../../shared/components/dropdown-menu'
import { EmptyData } from '../../shared/components/empty-data'
import { FloatActionButton } from '../../shared/components/float-action-button'
import { ListData } from '../../shared/components/list-data'
import { Skeleton } from '../../shared/components/skeleton'
import { Wrapper } from '../../shared/components/wrapper'
import { useRefreshOnFocus } from '../../shared/hooks/use-refresh-on-focus'
import { formatCurrency } from '../../shared/utils'

const FlashListAnimated = Animated.createAnimatedComponent(ListData)

export default function Home() {
  const route = useRouter()
  const { data: getDebtsPendingStats } = useGetDebtsPending()
  const { isPending, error, data, refetch, isFetching, isLoading } = useDebts()
  const [refreshing, setRefreshing] = useState(false)

  useRefreshOnFocus(refetch)

  const onRefresh = useCallback(async () => {
    setRefreshing(true)
    try {
      await refetch()
    } finally {
      setRefreshing(false)
    }
  }, [refetch])

  const translateY = useSharedValue(0)
  const lastScrollY = useSharedValue(0)

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      const currentScrollY = event.contentOffset.y

      if (currentScrollY > lastScrollY.value && currentScrollY > 10) {
        translateY.value = withTiming(200, { duration: 400 })
      } else if (currentScrollY < lastScrollY.value) {
        translateY.value = withTiming(0)
      }
      lastScrollY.value = currentScrollY
    },
  })

  const animatedViewScroller = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }))

  return (
    <Wrapper>
      <View className="h-16 flex-row items-center justify-between px-4">
        <View className="flex-row items-center gap-2">
          <Text className="text-2xl text-zinc-100">Devedores</Text>
          {(isPending || isFetching) && (
            <ActivityIndicator size={'small'} color={colors.violet[500]} />
          )}
        </View>
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => route.push('/search')}
            className="size-12 items-center justify-center"
          >
            <MaterialIcons name="search" size={24} color={colors.zinc[100]} />
          </TouchableOpacity>

          <DropdownMenuRoot>
            <DropdownTrigger asChild>
              <TouchableOpacity className="size-12 items-center justify-center">
                <MaterialIcons
                  name="more-vert"
                  color={colors.zinc[100]}
                  size={24}
                />
              </TouchableOpacity>
            </DropdownTrigger>
            <DropdownContent>
              <TouchableOpacity className="w-full items-center gap-2 p-4 flex-row">
                <MaterialIcons name="account-circle" size={16} color="#fff" />
                <Text className="text-white">Conta</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => route.push('/settings')}
                className="w-full items-center flex-row gap-2 p-4"
              >
                <MaterialIcons name="settings" size={16} color="#fff" />
                <Text className="text-white">Configuração</Text>
              </TouchableOpacity>
            </DropdownContent>
          </DropdownMenuRoot>
        </View>
      </View>

      {isLoading && (
        <View className="gap-4 px-4">
          {Array.from({ length: 20 }, (_, i) => (
            <Skeleton radius={20} key={i.toString()} height={96} />
          ))}
        </View>
      )}

      {data?.length > 0 && (
        <FlashListAnimated
          data={data}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => route.push(`/sale/${item.id}`)}>
              <Card
                data={{
                  name: item.customer.name,
                  amount: item.amount,
                  description: item.description,
                  createdAt: item.createdAt,
                }}
              />
            </TouchableOpacity>
          )}
          keyExtractor={item => item.id}
          onScroll={scrollHandler}
          onRefresh={onRefresh}
          refreshing={refreshing}
          ListEmptyComponent={
            <EmptyData
              description="Adicione um novo devedor para ve-lo nesta lista"
              title="Lista vazia"
            />
          }
        />
      )}
      <Animated.View
        style={animatedViewScroller}
        className="pointer-events-none h-20 bg-zinc-900 absolute left-0 right-0 bottom-0 items-center justify-center overflow-visible"
      >
        <View className="flex-row gap-2 items-end">
          <Text className="text-lg font-bold text-white">Total:</Text>
          <Text className="text-2xl font-bold text-violet-500">
            {formatCurrency(getDebtsPendingStats?.stats.totalAmount)}
          </Text>
        </View>
      </Animated.View>
      <FloatActionButton />
    </Wrapper>
  )
}
