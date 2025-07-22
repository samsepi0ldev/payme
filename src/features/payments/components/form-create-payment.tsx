import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { Alert, Text, View } from 'react-native'
import { z } from 'zod'

import { Button } from '../../../shared/components/button'
import { Input } from '../../../shared/components/input'
import { useCurrencyInput } from '../../../shared/hooks/use-currency-input'
import { formatCurrency } from '../../../shared/utils'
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
    createPayment.mutate({
      amount: currency.value,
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

        <Button onPress={handleSubmit(onSubmit)} disabled={isSubmitting}>
          {isSubmitting ? 'Salvando...' : 'Salvar'}
        </Button>
      </View>
    </>
  )
}
