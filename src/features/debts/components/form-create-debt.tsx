import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { zodResolver } from '@hookform/resolvers/zod'
import DateTimePicker from '@react-native-community/datetimepicker'
import { FlashList } from '@shopify/flash-list'
import { format } from 'date-fns'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Pressable, Text, TouchableOpacity, View } from 'react-native'
import Toast from 'react-native-toast-message'
import colors from 'tailwindcss/colors'
import z from 'zod'
import {
  BottomSheetContent,
  BottomSheetRoot,
  BottomSheetTrigger,
} from '../../../shared/components/bottom-sheet'
import { Input } from '../../../shared/components/input'
import { useCurrencyInput } from '../../../shared/hooks/use-currency-input'
import { useGetCustomer } from '../../customers/api/queries'
import { useCreateDebt } from '../api/mutations'

const schemaDebt = z.object({
  customerId: z.coerce.number(),
  description: z.string(),
  amount: z.coerce.number(),
  createdAt: z.date(),
})

type DebtData = z.infer<typeof schemaDebt>

export function FormCreateDebt() {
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

  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    watch,
    reset,
  } = useForm<DebtData>({
    resolver: zodResolver(schemaDebt),
    defaultValues: {
      createdAt: new Date(),
    },
  })

  function createSale(data: DebtData) {
    console.log(data)
    createDebt.mutate(
      {
        description: data.description,
        amount: currency.value,
        createdAt: data.createdAt,
        customerId: data.customerId,
      },
      {
        onSuccess: () => {
          Toast.show({
            type: 'success',
            text1: 'Venda cadastrada com sucesso',
          })
          reset()
          currency.onChangeText('')
        },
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
        {errors.customerId && (
          <Text className="text-red-400">{errors.customerId.message}</Text>
        )}
        <Controller
          control={control}
          name="description"
          render={({ field: { onChange } }) => (
            <Input onChangeText={onChange} placeholder="Descrição da venda" />
          )}
        />
        {errors.description && (
          <Text className="text-red-400">{errors.description.message}</Text>
        )}
        <Controller
          control={control}
          name="amount"
          render={({ field: { onChange } }) => (
            <Input
              onChangeText={text => {
                currency.onChangeText(text)
                onChange(currency.value)
              }}
              value={currency.displayValue}
              placeholder="R$ 0.0"
              keyboardType="numeric"
            />
          )}
        />
        {errors.amount && (
          <Text className="text-red-400">{errors.amount.message}</Text>
        )}
        <Pressable
          onPress={() => setDateIsVisible(true)}
          className="border border-zinc-600 rounded-xl p-4 items-center justify-center"
        >
          <Text className="text-violet-500 text-lg">
            {format(watch().createdAt, "dd 'de' MMMM 'de' yyyy")}
          </Text>
        </Pressable>
        {dateIsVisible && (
          <View className="absolute inset-0 z-10 items-center justify-center">
            <Controller
              control={control}
              name="createdAt"
              render={({ field: { onChange } }) => (
                <DateTimePicker
                  value={createdAt}
                  mode="date"
                  onChange={onChangeData}
                />
              )}
            />
          </View>
        )}
        {errors.createdAt && (
          <Text className="text-red-400">{errors.createdAt.message}</Text>
        )}
        <TouchableOpacity
          onPress={handleSubmit(createSale)}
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
          <Controller
            control={control}
            name="customerId"
            render={({ field: { onChange } }) => (
              <FlashList
                data={customers || []}
                keyExtractor={item => String(item.id)}
                contentContainerClassName="pb-10 pt-2"
                extraData={customer.id}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    className="p-4 rounded-xl bg-zinc-900/55 mb-2 flex-row items-center justify-between"
                    onPress={() => {
                      onChange(item.id)
                      setCustomer(item)
                    }}
                  >
                    <Text className="text-zinc-100">{item.name}</Text>
                    {watch().customerId === item.id && (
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
            )}
          />
        </View>
      </BottomSheetContent>
    </BottomSheetRoot>
  )
}
