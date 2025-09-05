import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { FlashList } from '@shopify/flash-list'
import { format } from 'date-fns'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'
import colors from 'tailwindcss/colors'

import { useDeleteDebt } from '../../features/debts/api/mutations'
import { useDebtById } from '../../features/debts/api/queries'
import { FormUpdateDebt } from '../../features/debts/components/form-update-debt'
import { FormCreatePayment } from '../../features/payments/components/form-create-payment'
import {
  BottomSheetContent,
  BottomSheetRoot,
  BottomSheetTrigger,
} from '../../shared/components/bottom-sheet'
import { CardInfo } from '../../shared/components/card-info'
import {
  DialogClose,
  DialogContent,
  DialogPortal,
  DialogRoot,
  DialogTrigger,
} from '../../shared/components/dialog'
import { Wrapper } from '../../shared/components/wrapper'
import { useRefreshOnFocus } from '../../shared/hooks/use-refresh-on-focus'
import { formatCurrency } from '../../shared/utils'
import { cn } from '../../shared/utils/cn'

export default function Sale() {
  const router = useRouter()
  const local = useLocalSearchParams()
  const deleteDebt = useDeleteDebt()

  const { data, isPending, error, refetch, isFetching } = useDebtById({
    id: Number(local.id),
  })

  function handleDeleteDebt() {
    deleteDebt.mutate(
      { id: Number(local.id) },
      {
        onSuccess: () => router.replace('/'),
      }
    )
  }

  useRefreshOnFocus(refetch)

  if (isPending) {
    return (
      <View className="bg-zinc-900 flex-1 items-center justify-center">
        <ActivityIndicator size="large" color={colors.violet[500]} />
      </View>
    )
  }

  return (
    <Wrapper>
      <BottomSheetRoot>
        <DialogRoot>
          <View className="h-14 flex-row items-center justify-between px-4">
            <View className="flex-row items-center gap-4">
              <TouchableOpacity
                onPress={router.back}
                className="size-12 items-center justify-center"
              >
                <MaterialIcons
                  name="arrow-back"
                  size={24}
                  color={colors.zinc[100]}
                />
              </TouchableOpacity>
              <View className="flex-row items-center gap-2">
                <Text className="text-2xl text-white">
                  {data?.customer.name}
                </Text>
                {isFetching && (
                  <ActivityIndicator
                    size={'small'}
                    color={colors.violet[500]}
                  />
                )}
              </View>
            </View>
            <View className="flex-row items-center">
              <BottomSheetTrigger className="size-12 items-center justify-center">
                <MaterialIcons name="edit" size={24} color={colors.white} />
              </BottomSheetTrigger>

              <DialogTrigger>
                <MaterialIcons name="delete" size={24} color={colors.white} />
              </DialogTrigger>
            </View>
          </View>
          <View className="gap-10 my-4 mt-10">
            <View className="items-center justify-center gap-2 px-4">
              <Text className="text-2xl text-white font-bold text-center">
                {data.description}
              </Text>
              <Text className="text-white">
                {format(data.createdAt, "dd 'de' MMMM 'de' yyyy")}
              </Text>
            </View>
            <View className="flex-row items-center justify-evenly">
              <View className="items-center justify-center">
                <Text className="text-white">Restante</Text>
                <Text className="text-2xl text-violet-500 font-bold">
                  {formatCurrency(data.amount - data.payment)}
                </Text>
              </View>
              <View className="items-center justify-center">
                <Text className="text-white">Divida</Text>
                <Text
                  className={cn(
                    'text-2xl text-white font-bold',
                    data.amount - data.payment < 0 && 'line-through'
                  )}
                >
                  {formatCurrency(data.amount)}
                </Text>
              </View>
            </View>
            <Text className="text-white mx-auto">Movimentos</Text>
          </View>
          <View className="h-2/3">
            <FlashList
              data={data.payments}
              keyExtractor={item => String(item.id)}
              contentContainerStyle={{
                paddingHorizontal: 16,
                paddingBottom: 56,
              }}
              renderItem={({ item }) => (
                <CardInfo amount={item.amount} date={item.paidAt} payment />
              )}
              estimatedItemSize={76.7}
            />
          </View>
          <BottomSheetRoot>
            <BottomSheetTrigger className="absolute bottom-10 right-10 bg-violet-500 p-4 rounded-2xl">
              <MaterialIcons name="add" size={24} color={colors.white} />
            </BottomSheetTrigger>
            <BottomSheetContent className="pt-8">
              <FormCreatePayment
                amount={data.amount - data.payment}
                id={data.id}
              />
            </BottomSheetContent>
          </BottomSheetRoot>
          <DialogPortal>
            <DialogContent>
              <Text className="text-xl text-white">Deletar divida</Text>
              <Text className="text-zinc-500">
                Voce esta presta a excluir sua venda permanentemente!
              </Text>
              <View className="flex-row items-center justify-end gap-5">
                <DialogClose>
                  <Text className="text-lg text-violet-500">Cancelar</Text>
                </DialogClose>
                <TouchableOpacity onPress={handleDeleteDebt}>
                  <Text className="text-lg text-violet-500">Excluir</Text>
                </TouchableOpacity>
              </View>
            </DialogContent>
          </DialogPortal>
        </DialogRoot>
        <BottomSheetContent>
          <FormUpdateDebt data={data} />
        </BottomSheetContent>
      </BottomSheetRoot>
    </Wrapper>
  )
}
