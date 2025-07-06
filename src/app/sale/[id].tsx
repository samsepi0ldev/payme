import { useGlobalSearchParams, useLocalSearchParams, useRouter } from 'expo-router'
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native'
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

export default function Sale() {
  const router = useRouter()
  const local = useLocalSearchParams()
  const { db } = useDatabase()

  async function getDebitInfo () {
    const debit = await db.query.debts.findFirst({
      where: ((debts, { eq }) => eq(debts.id, Number(local.id))),
      with: {
        payments: true,
        customer: true
      }
    })
    const totalPayments = debit.payments.reduce((acc, payment) => acc + payment.amount, 0)
    return {
      ...debit,
      payment: totalPayments
    }
  }

  const { data, isPending, error, refetch, isFetching } = useQuery({
    queryKey: ['debit', local.id],
    queryFn: getDebitInfo
  })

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
              <TouchableOpacity>
                <Text className='text-lg text-violet-500'>Excluir</Text>
              </TouchableOpacity>
            </View>
          </DialogContent>
        </DialogPortal>
      </DialogRoot>
      <BottomSheetContent>
        <View className='gap-6 pt-4'>
          <Text className='text-white font-semibold text-2xl text-center'>Editar Venda</Text>
          <Input defaultValue={String(data.amount)} placeholder='R$ 0.0' />
          <Input defaultValue={data.description} placeholder='Descrição' />
          <Button>
            Atualizar
          </Button>
        </View>
      </BottomSheetContent>
      </BottomSheetRoot>
    </Wrapper>
  )
}
