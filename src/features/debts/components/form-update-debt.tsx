import DateTimePicker from '@react-native-community/datetimepicker'
import { format } from 'date-fns'
import { useState } from 'react'
import { Pressable, Text, View } from 'react-native'

import { Button } from '../../../shared/components/button'
import { Input } from '../../../shared/components/input'
import { useCurrencyInput } from '../../../shared/hooks/use-currency-input'
import { useUpdateDebt } from '../api/mutations'

type RequestDataDebit = {
  id: number
  description: string
  amount: number
  createdAt: Date
}

interface FormUpdateDebtProps {
  data: RequestDataDebit
}

export function FormUpdateDebt({ data }: FormUpdateDebtProps) {
  const updateDebt = useUpdateDebt()
  const currency = useCurrencyInput(data.amount)
  const [dateIsVisible, setDateIsVisible] = useState(false)
  const [updateDebit, setUpdateDebit] = useState<RequestDataDebit | undefined>(
    data
  )

  function handleUpdateDebt() {
    updateDebt.mutate(
      {
        amount: currency.value,
        createdAt: updateDebit.createdAt,
        description: updateDebit.description,
        id: data.id,
      },
      {
        onSuccess: () => {
          currency.onChangeText('')
        },
      }
    )
  }

  function onChangeData(_, selectedDate?: Date) {
    setDateIsVisible(false)

    if (selectedDate) {
      setUpdateDebit({ ...data, createdAt: selectedDate })
    }
  }
  return (
    <View className="gap-6 pt-4">
      <Text className="text-white font-semibold text-2xl text-center">
        Editar Venda
      </Text>
      <Input
        onChangeText={currency.onChangeText}
        value={currency.displayValue}
        defaultValue={currency.displayValue}
        placeholder="R$ 0.0"
        keyboardType="numeric"
      />
      <Input
        onChangeText={text =>
          setUpdateDebit({ ...updateDebit, description: text })
        }
        defaultValue={data.description}
        placeholder="Descrição"
      />
      <Pressable
        onPress={() => setDateIsVisible(true)}
        className="border border-zinc-600 rounded-xl p-4 items-center justify-center"
      >
        <Text className="text-violet-500 text-lg">
          {updateDebit.createdAt
            ? format(updateDebit.createdAt, "dd 'de' MMMM 'de' yyyy")
            : format(new Date(), "dd 'de' MMMM 'de' yyyy")}
        </Text>
      </Pressable>
      {dateIsVisible && (
        <View className="absolute inset-0 z-10 items-center justify-center">
          <DateTimePicker
            value={new Date(updateDebit?.createdAt)}
            mode="date"
            onChange={onChangeData}
          />
        </View>
      )}
      <Button onPress={handleUpdateDebt}>Atualizar</Button>
    </View>
  )
}
