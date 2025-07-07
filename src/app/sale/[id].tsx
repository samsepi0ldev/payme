import { useGlobalSearchParams, useLocalSearchParams, useRouter } from 'expo-router'
import { View, Text, TouchableOpacity, Pressable, ActivityIndicator } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { useQuery } from '@tanstack/react-query'

import { Wrapper } from '../../components/wrapper'
import colors from 'tailwindcss/colors'
import { CardInfo } from '../../components/card-info'
import { DialogClose, DialogContent, DialogPortal, DialogRoot, DialogTrigger, } from '../../components/dialog'
import { BottomSheetContent, BottomSheetRoot, BottomSheetTrigger } from '../../components/bottom-sheet'
import { Input } from '../../components/input'
import { Button } from '../../components/button'
import { useDatabase } from '../../infra/database/db'
import { debts } from '../../infra/database/schemas'
import { format } from 'date-fns'
import { formatCurrency } from '../../utils'
import { cn } from '../../utils/cn'
import { ListData } from '../../components/list-data'
import { useRefreshOnFocus } from '../../hooks/use-refresh-on-focus'
import { FlashList } from '@shopify/flash-list'
import { useDebtById } from '../../features/debits/api/queries'
import { useDeleteDebt, useUpdateDebt } from '../../features/debits/api/mutations'
import React, { useState } from 'react'
import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker'

type RequestDataDebit = {
  description: string
  amount: number
  createdAt: Date
}

export default function Sale() {
  const router = useRouter()
  const local = useLocalSearchParams()
  const deleteDebt = useDeleteDebt()
  const updateDebt = useUpdateDebt()
  const [dateIsVisible, setDateIsVisible] = useState(false)
  const { data, isPending, error, refetch, isFetching } = useDebtById({ id: Number(local.id) })
  const [updateDebit, setUpdateDebit] = useState<RequestDataDebit | undefined>(data)

  function handleDeleteDebt() {
    deleteDebt.mutate({ id: Number(local.id) }, {
      onSuccess: () => router.replace('/')
    })
  }

  function handleUpdateDebt () {
    console.log('=> page edit debit id: ', data.id)
    updateDebt.mutate({
      amount: updateDebit.amount,
      createdAt: updateDebit.createdAt,
      description: updateDebit.description,
      id: data.id
    })
  }

  function onChangeData(_, selectedDate?: Date) {
    setDateIsVisible(false)

    if (selectedDate) {
      setUpdateDebit({ ...data, createdAt: selectedDate })
    }
  }

  useRefreshOnFocus(refetch)

  if (isPending) {
    return (
      <View className='bg-zinc-900 flex-1 items-center justify-center'>
        <ActivityIndicator size='large' color={colors.violet[500]} />
      </View>
    )
  }

  return (
    <Wrapper>
      <BottomSheetRoot>
        <DialogRoot>
          <View className='h-14 flex-row items-center justify-between px-4'>
            <View className='flex-row items-center gap-4'>
              <TouchableOpacity
                onPress={router.back}
                className='size-12 items-center justify-center'>
                <MaterialIcons name='arrow-back' size={24} color={colors.zinc[100]} />
              </TouchableOpacity>
              <View className='flex-row items-center gap-2'>
                <Text className='text-2xl text-white'>
                  {data.customer.name}
                </Text>
                {(isFetching) && <ActivityIndicator size={'small'} color={colors.violet[500]} />}
              </View>
            </View>
            <View className='flex-row items-center'>
              <BottomSheetTrigger className='size-12 items-center justify-center'>
                <MaterialIcons name='edit' size={24} color={colors.white} />
              </BottomSheetTrigger>

              <DialogTrigger>
                <MaterialIcons name='delete' size={24} color={colors.white} />
              </DialogTrigger>

            </View>
          </View>
          <View className='gap-10 my-4'>
            <View className='items-center justify-center'>
              <Text className='text-2xl text-white font-bold'>
                {data.description}
              </Text>
              <Text className='text-white'>
                {format(data.createdAt, "dd 'de' MMMM 'de' yyyy")}
              </Text>
            </View>
            <View className='flex-row items-center justify-evenly'>
              <View className='items-center justify-center'>
                <Text className='text-white'>Restante</Text>
                <Text className='text-2xl text-violet-500 font-bold'>
                  {formatCurrency(data.amount - data.payment)}
                </Text>
              </View>
              <View className='items-center justify-center'>
                <Text className='text-white'>Divida</Text>
                <Text className={cn(
                  'text-2xl text-white font-bold',
                  (data.amount - data.payment) < 0 && 'line-through'
                )}>
                  {formatCurrency(data.amount)}
                </Text>
              </View>
            </View>
            <Text className='text-white mx-auto'>Movimentos</Text>
          </View>
          <FlashList
            data={data.payments}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingBottom: 48,
            }}
            renderItem={({ item }) => (
              <CardInfo
                amount={item.amount}
                date={item.paidAt}
                payment
              />
            )}
            estimatedItemSize={76.7}
          />
          <BottomSheetRoot>
            <BottomSheetTrigger className='absolute bottom-10 right-10 bg-violet-500 p-4 rounded-2xl'>
              <MaterialIcons name='add' size={24} color={colors.white} />
            </BottomSheetTrigger>
            <BottomSheetContent className='pt-8'>
              <Text className='text-center text-2xl font-semibold text-white'>Novo pagamento</Text>
              <View className='mt-6 gap-6'>
                <Input placeholder='R$ 0.00' />

                <Button>
                  Salvar
                </Button>
              </View>
            </BottomSheetContent>
          </BottomSheetRoot>
          <DialogPortal>
            <DialogContent>
              <Text className='text-xl text-white'>Deletar divida</Text>
              <Text className='text-zinc-500'>Voce esta presta a excluir sua venda permanentemente!</Text>
              <View className='flex-row items-center justify-end gap-5'>
                <DialogClose>
                  <Text className='text-lg text-violet-500'>Cancelar</Text>
                </DialogClose>
                <TouchableOpacity onPress={handleDeleteDebt}>
                  <Text className='text-lg text-violet-500'>Excluir</Text>
                </TouchableOpacity>
              </View>
            </DialogContent>
          </DialogPortal>
        </DialogRoot>
        <BottomSheetContent>
          <View className='gap-6 pt-4'>
            <Text className='text-white font-semibold text-2xl text-center'>Editar Venda</Text>
            <Input onChangeText={text => setUpdateDebit({ ...updateDebit, amount: Number(text) })} defaultValue={String(data.amount)} placeholder='R$ 0.0' />
            <Input onChangeText={text => setUpdateDebit({ ...updateDebit, description: text })} defaultValue={data.description} placeholder='Descrição' />
            <Pressable onPress={() => setDateIsVisible(true)} className='border border-zinc-600 rounded-xl p-4 items-center justify-center'>
              <Text className='text-violet-500 text-lg'>
                {data?.createdAt
                  ? format(data.createdAt, "dd 'de' MMMM 'de' yyyy")
                  : format(new Date(), "dd 'de' MMMM 'de' yyyy")
                }
              </Text>
            </Pressable>
            {dateIsVisible && (
              <View className='absolute inset-0 z-10 items-center justify-center'>
                <DateTimePicker
                  value={new Date(updateDebit?.createdAt)}
                  mode='date'
                  onChange={onChangeData}
                />
              </View>
            )}
            <Button onPress={handleUpdateDebt}>
              Atualizar
            </Button>
          </View>
        </BottomSheetContent>
      </BottomSheetRoot>
    </Wrapper>
  )
}
