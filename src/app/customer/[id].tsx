import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { format } from 'date-fns'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'
import colors from 'tailwindcss/colors'

import { useDeleteCustomer } from '../../features/customers/api/mutations'
import { useGetCustomerById } from '../../features/customers/api/queries'
import { CustomerTransactionForm } from '../../features/customers/components/customer-transaction-form'
import { FormUpdateCustomer } from '../../features/customers/components/form-update-customer'
import {
  BottomSheetContent,
  BottomSheetRoot,
  BottomSheetTrigger,
  useBottomSheet,
} from '../../shared/components/bottom-sheet'
import { CardInfo } from '../../shared/components/card-info'
import {
  DialogClose,
  DialogContent,
  DialogPortal,
  DialogRoot,
  DialogTrigger,
} from '../../shared/components/dialog'
import { ListData } from '../../shared/components/list-data'
import { Wrapper } from '../../shared/components/wrapper'
import { useCurrencyInput } from '../../shared/hooks/use-currency-input'
import { useRefreshOnFocus } from '../../shared/hooks/use-refresh-on-focus'
import { formatCurrency } from '../../shared/utils'
import { cn } from '../../shared/utils/cn'

export default function Customer() {
  const router = useRouter()
  const local = useLocalSearchParams()
  const deleteCustomer = useDeleteCustomer()

  const { data, isLoading, isFetching, refetch, error } = useGetCustomerById({
    id: Number(local.id),
  })

  // useRefreshOnFocus(refetch)

  function handleDeleteCustomer() {
    deleteCustomer.mutate(
      { id: data.id },
      { onSuccess: () => router.replace('/customers') }
    )
  }

  if (isLoading) {
    return (
      <View className="bg-zinc-900 absolute inset-0 items-center justify-center">
        <ActivityIndicator color={colors.violet[500]} size="large" />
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
              <View className="flex-row gap-2">
                <Text className="text-2xl text-white">{data.name}</Text>
                {isFetching && (
                  <ActivityIndicator color={colors.white} size="small" />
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
          <View className="gap-10 my-4">
            <View className="items-center justify-center">
              <Text className="text-2xl text-white font-bold">{data.name}</Text>
              <Text className="text-white">
                {format(data.createdAt, "dd 'de' MMMM 'de' yyyy")}
              </Text>
            </View>
            <View className="flex-row items-center justify-evenly">
              <View className="items-center justify-center">
                <Text className="text-white">Restante</Text>
                <Text className="text-2xl text-violet-500 font-bold">
                  {formatCurrency(data.summary.remaining)}
                </Text>
              </View>
              <View className="items-center justify-center">
                <Text className="text-white">Divida</Text>
                <Text
                  className={cn(
                    'text-2xl text-white font-bold',
                    data.summary.remaining === 0 && 'line-through'
                  )}
                >
                  {formatCurrency(data.summary.debts || 0)}
                </Text>
              </View>
            </View>
            <Text className="text-white mx-auto">Movimentos</Text>
          </View>
          <View className="h-2/3">
            <ListData
              data={data.summary.transactions}
              renderItem={({ item }) => (
                <CardInfo
                  amount={item.amount}
                  date={new Date(item.date)}
                  description={''}
                  payment={item.type === 'payment'}
                />
              )}
            />
          </View>

          <BottomSheetRoot>
            <BottomSheetTrigger className="absolute bottom-10 right-10 bg-violet-500 p-4 rounded-2xl">
              <MaterialIcons name="add" size={24} color={colors.white} />
            </BottomSheetTrigger>
            <BottomSheetContent>
              <CustomerTransactionForm customerId={data.id} />
            </BottomSheetContent>
          </BottomSheetRoot>

          <DialogPortal>
            <DialogContent>
              <Text className="text-xl text-white">Deletar cliente</Text>
              <Text className="text-zinc-500">
                Voce esta presta a excluir seu cliente permanentemente
                automaticamente todas dividas desse cliente serão deletadas!
              </Text>
              <View className="flex-row items-center justify-end gap-5">
                <DialogClose>
                  <Text className="text-lg text-violet-500">Cancelar</Text>
                </DialogClose>
                <TouchableOpacity onPress={handleDeleteCustomer}>
                  <Text className="text-lg text-violet-500">Excluir</Text>
                </TouchableOpacity>
              </View>
            </DialogContent>
          </DialogPortal>
        </DialogRoot>
        <BottomSheetContent>
          <FormUpdateCustomer customer={data} />
        </BottomSheetContent>
      </BottomSheetRoot>
    </Wrapper>
  )
}
