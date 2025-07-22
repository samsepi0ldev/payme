import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'expo-router'
import { Controller, useForm } from 'react-hook-form'
import { Text, TouchableOpacity, View } from 'react-native'
import z from 'zod'
import { Input } from '../../../shared/components/input'
import { useCreateCustomer } from '../api/mutations'

const customerSchema = z.object({
  name: z.string({ message: 'O campo nome é obrigatório' }).min(1),
})

type CreateCustomerType = z.infer<typeof customerSchema>

export function FormCreateCustomer() {
  const router = useRouter()
  const createCustomer = useCreateCustomer()
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateCustomerType>({
    resolver: zodResolver(customerSchema),
  })

  function handleCreateCustomer(data: CreateCustomerType) {
    createCustomer.mutate(
      {
        name: data.name,
      },
      {
        onSuccess: () => router.replace('/customers'),
      }
    )
  }

  return (
    <View className="p-4 gap-4">
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, value } }) => (
          <Input
            placeholder="Nome do cliente"
            onChangeText={onChange}
            value={value}
            error={!!errors.name}
          />
        )}
      />
      {errors.name && (
        <Text className="text-red-400">{errors.name.message}</Text>
      )}
      <TouchableOpacity
        onPress={handleSubmit(handleCreateCustomer)}
        className="p-4 w-full items-center justify-center bg-violet-500 rounded-xl"
      >
        <Text className="text-lg text-violet-100 font-bold">Salvar</Text>
      </TouchableOpacity>
    </View>
  )
}
