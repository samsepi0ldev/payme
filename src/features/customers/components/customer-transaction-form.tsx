import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
  ActivityIndicator,
  Alert,
  Text,
  TouchableNativeFeedback,
  View,
} from 'react-native'
import Toast from 'react-native-toast-message'
import colors from 'tailwindcss/colors'
import z from 'zod'
import { useBottomSheet } from '../../../shared/components/bottom-sheet'
import { Button } from '../../../shared/components/button'
import { Input } from '../../../shared/components/input'
import { useCurrencyInput } from '../../../shared/hooks/use-currency-input'
import { cn } from '../../../shared/utils/cn'
import { useCreateDebt } from '../../debts/api/mutations'
import { useCreatePayment } from '../../payments/api/mutations'

const transactionScheme = z.object({
  amount: z.coerce.number().min(0.1),
  description: z.string().nullable(),
  customerId: z.number(),
})

type TransactionType = z.infer<typeof transactionScheme>

interface CustomerTransactionFormProps {
  customerId: number
}

export function CustomerTransactionForm({
  customerId,
}: CustomerTransactionFormProps) {
  const currency = useCurrencyInput()
  const bottomSheet = useBottomSheet()
  const createPayment = useCreatePayment()
  const createDebt = useCreateDebt()

  const [activeTransaction, setActiveTransaction] = useState<
    'payment' | 'debt'
  >('debt')

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TransactionType>({
    resolver: zodResolver(transactionScheme),
    defaultValues: {
      amount: 0,
      customerId: customerId,
      description: null,
    },
  })

  function createTransaction(data: TransactionType) {
    if (activeTransaction === 'debt') {
      return createDebt.mutate(
        {
          amount: data.amount,
          createdAt: new Date(),
          customerId: data.customerId,
          description: data.description,
        },
        {
          onSuccess: (_, d) => {
            Toast.show({
              type: 'success',
              text1: 'Debt save successfully',
              text2: JSON.stringify(d),
            })
            reset()
          },
          onError: error => {
            Toast.show({
              type: 'error',
              text1: error.message,
            })
            reset()
          },
        }
      )
    }
    // createPayment.mutate()
    Alert.alert('Coming soon')
  }

  return (
    <View className="gap-4 pt-4">
      <Text className="text-white font-semibold text-2xl text-center">
        Novo movimento
      </Text>
      <View className="w-full h-12 flex-row items-center rounded-full overflow-hidden border border-zinc-500 mt-4">
        <TouchableNativeFeedback
          onPress={() => setActiveTransaction('payment')}
        >
          <View
            className={cn(
              'items-center justify-center flex-row gap-2 flex-1 h-full px-4',
              activeTransaction === 'payment' ? 'bg-violet-500/50' : undefined
            )}
          >
            <MaterialIcons name="add" size={16} color={colors.white} />
            <Text className="text-white text-lg">Pagamento</Text>
          </View>
        </TouchableNativeFeedback>
        <View className="w-px h-full bg-zinc-500" />
        <TouchableNativeFeedback onPress={() => setActiveTransaction('debt')}>
          <View
            className={cn(
              'items-center justify-center flex-row gap-2 flex-1 h-full px-4',
              activeTransaction === 'debt' ? 'bg-violet-500/50' : undefined
            )}
          >
            <MaterialIcons name="remove" size={16} color={colors.white} />
            <Text className="text-white text-lg">Divida</Text>
          </View>
        </TouchableNativeFeedback>
      </View>
      <Controller
        control={control}
        name="amount"
        render={({ field: { onChange } }) => (
          <Input
            placeholder="R$ 0.00"
            keyboardType="numeric"
            value={currency.displayValue}
            onChangeText={text => {
              currency.onChangeText(text)
              onChange(currency.value)
            }}
          />
        )}
      />
      {errors.amount && (
        <Text className="text-red-400">{errors.amount.message}</Text>
      )}
      {activeTransaction === 'debt' && (
        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, value } }) => (
            <Input
              onChangeText={onChange}
              value={value}
              placeholder="Descrição"
            />
          )}
        />
      )}
      {errors.description && (
        <Text className="text-red-400">{errors.description.message}</Text>
      )}
      <Button
        disabled={createDebt.isPending}
        onPress={handleSubmit(createTransaction)}
      >
        {createDebt.isPending ? (
          <ActivityIndicator size="small" color="white" />
        ) : (
          'Salvar'
        )}
      </Button>
    </View>
  )
}
