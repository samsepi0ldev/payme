import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import DateTimePicker from '@react-native-community/datetimepicker'
import { FlashList } from '@shopify/flash-list'
import { format } from 'date-fns'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Pressable, Text, TouchableOpacity, View } from 'react-native'
import colors from 'tailwindcss/colors'

import {
  BottomSheetContent,
  BottomSheetRoot,
  BottomSheetTrigger,
} from '../../../shared/components/bottom-sheet'
import { Input } from '../../../shared/components/input'
import { useCurrencyInput } from '../../../shared/hooks/use-currency-input'
import { useGetCustomer } from '../../customers/api/queries'
import { useCreateDebt } from '../api/mutations'

type RequestDataDebit = {
  customerId: number
  description: string
  amount: number
  createdAt: Date
}

export function FormCreateDebt() {
  const router = useRouter()
  const [description, setDescription] = useState('')
  const currency = useCurrencyInput()
  const [createdAt, setCreatedAt] = useState(new Date())
  const [customer, setCustomer] = useState({
    name: '',
    id: undefined,
  })
  const [dateIsVisible, setDateIsVisible] = useState(false)
  const createDebt = useCreateDebt()
  const { data: customers } = useGetCustomer()

  function createSale() {
    createDebt.mutate(
      {
        description,
        amount: currency.value,
        createdAt,
        customerId: customer.id,
      },
      {
        onSuccess: () => router.replace('/'),
      }
    )
  }

  function onChangeData(_, selectedDate?: Date) {
    setDateIsVisible(false)

    if (selectedDate) {
      setCreatedAt(selectedDate)
    }
  }
  return (
    <BottomSheetRoot>
      <View className="p-4 gap-4">
        <BottomSheetTrigger>
          <View className="w-full border rounded-2xl p-4 border-zinc-600 text-zinc-100 text-lg">
            <Text className="text-zinc-300">
              {!customer.name ? 'Nome do Cliente' : customer.name}
            </Text>
          </View>
        </BottomSheetTrigger>

        <Input
          onChangeText={text => setDescription(text)}
          placeholder="Descrição da venda"
        />
        <Input
          onChangeText={currency.onChangeText}
          value={currency.displayValue}
          placeholder="R$ 0.0"
          keyboardType="numeric"
        />
        <Pressable
          onPress={() => setDateIsVisible(true)}
          className="border border-zinc-600 rounded-xl p-4 items-center justify-center"
        >
          <Text className="text-violet-500 text-lg">
            {format(createdAt, "dd 'de' MMMM 'de' yyyy")}
          </Text>
        </Pressable>
        {dateIsVisible && (
          <View className="absolute inset-0 z-10 items-center justify-center">
            <DateTimePicker
              value={createdAt}
              mode="date"
              onChange={onChangeData}
            />
          </View>
        )}
        <TouchableOpacity
          onPress={createSale}
          className="p-4 w-full items-center justify-center bg-violet-500 rounded-xl"
        >
          <Text className="text-lg text-violet-100 font-bold">Salvar</Text>
        </TouchableOpacity>
      </View>
      <BottomSheetContent>
        <View className="h-80">
          <Text className="text-zinc-100 text-lg font-bold mb-4">
            Selecionar Cliente
          </Text>
          <FlashList
            data={customers || []}
            keyExtractor={item => String(item.id)}
            contentContainerClassName="pb-10 pt-2"
            extraData={customer.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                className="p-4 rounded-xl bg-zinc-900/55 mb-2 flex-row items-center justify-between"
                onPress={() => {
                  setCustomer(item)
                }}
              >
                <Text className="text-zinc-100">{item.name}</Text>
                {customer.id === item.id && (
                  <MaterialIcons
                    name="check-circle"
                    size={20}
                    color={colors.violet[500]}
                  />
                )}
              </TouchableOpacity>
            )}
            estimatedItemSize={60}
          />
        </View>
      </BottomSheetContent>
    </BottomSheetRoot>
  )
}
