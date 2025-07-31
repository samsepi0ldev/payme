import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { ActivityIndicator, Alert, Text, View } from 'react-native'
import Toast from 'react-native-toast-message'
import { z } from 'zod'
import { Button } from '../../../shared/components/button'
import { Input } from '../../../shared/components/input'
import { useCurrencyInput } from '../../../shared/hooks/use-currency-input'
import { formatCurrency } from '../../../shared/utils'
import { cn } from '../../../shared/utils/cn'
import { useCreatePayment } from '../api/mutations'

interface FormCreatePaymentProps {
  amount: number
  id: number
}

const createPaymentSchema = (maxAmount: number) =>
  z.object({
    amount: z
      .number({ required_error: 'Valor é obrigatório' })
      .min(0.01, 'Valor deve ser maior que zero')
      .max(
        maxAmount,
        `Valor não pode ser maior que ${formatCurrency(maxAmount)}`
      ),
  })

export function FormCreatePayment({ amount, id }: FormCreatePaymentProps) {
  const createPayment = useCreatePayment()
  const paymentSchema = createPaymentSchema(amount)
  const currency = useCurrencyInput()

  type PaymentFormData = z.infer<typeof paymentSchema>

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      amount: 0,
    },
  })

  function onSubmit() {
    if (amount < currency.value) {
      return Alert.alert('Valor excedente a divida')
    }
    createPayment.mutate(
      {
        amount: currency.value,
        debtId: id,
      },
      {
        onSuccess: () => {
          Toast.show({
            type: 'success',
            text1: 'Pagamento cadastrado com sucesso!',
          })
          reset()
          currency.onChangeText('')
        },
      }
    )
  }

  function fullPayment() {
    if (amount <= 0) {
      return Alert.alert('Valor excedente a divida')
    }
    createPayment.mutate({
      amount: amount,
      debtId: id,
    })
  }

  return (
    <>
      <Text className="text-center text-2xl font-semibold text-white">
        Novo pagamento
      </Text>
      <View className="mt-6 gap-6">
        <Controller
          control={control}
          name="amount"
          render={({ field: { onChange } }) => (
            <View>
              <Input
                placeholder="R$ 0,00"
                keyboardType="numeric"
                value={currency.displayValue}
                onChangeText={text => {
                  currency.onChangeText(text)
                  onChange(currency.value)
                }}
                error={!!errors.amount}
              />
              {errors.amount && (
                <Text className="text-red-400 text-sm mt-1">
                  {errors.amount.message}
                </Text>
              )}
            </View>
          )}
        />

        <Button
          className="items-center justify-center"
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting || createPayment.isPending}
        >
          {isSubmitting || createPayment.isPending ? (
            <ActivityIndicator size="small" color="white" />
          ) : (
            'Pagar parcial'
          )}
        </Button>
        <Text className="text-center font-black text-white">OU</Text>
        <Button
          onPress={fullPayment}
          disabled={isSubmitting || createPayment.isPending}
          className={cn(
            'bg-zinc-700',
            isSubmitting || (createPayment.isPending && 'opacity-50')
          )}
        >
          {isSubmitting || createPayment.isPending ? (
            <ActivityIndicator size="small" color="white" />
          ) : (
            'Pagar tudo'
          )}
        </Button>
      </View>
    </>
  )
}
