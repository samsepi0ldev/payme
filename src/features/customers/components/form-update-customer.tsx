import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'expo-router'
import { Controller, useForm } from 'react-hook-form'
import { Text, View } from 'react-native'
import z from 'zod'

import { Button } from '../../../shared/components/button'
import { Input } from '../../../shared/components/input'
import { useUpdateCustomer } from '../api/mutations'

const customerSchema = z.object({
  name: z.string({ message: 'O campo nome é obrigatório' }).min(1),
})

type CreateCustomerType = z.infer<typeof customerSchema>

interface FormUpdateCustomerProps {
  id: number
}

export function FormUpdateCustomer({ id }: FormUpdateCustomerProps) {
  const router = useRouter()
  const updateCustomer = useUpdateCustomer()
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateCustomerType>({
    resolver: zodResolver(customerSchema),
  })

  function handleCreateCustomer(data: CreateCustomerType) {
    updateCustomer.mutate(
      {
        id,
        name: data.name,
      },
      {
        onSuccess: () => router.replace('/customers'),
      }
    )
  }
  return (
    <View className="gap-4">
      <Text className="text-2xl font-semibold text-white text-center">
        Editar Cliente
      </Text>
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, value } }) => (
          <Input placeholder="Nome" value={value} onChangeText={onChange} />
        )}
      />
      {errors.name && (
        <Text className="text-red-400">{errors.name.message}</Text>
      )}
      <Button onPress={handleSubmit(handleCreateCustomer)}>Atualizar</Button>
    </View>
  )
}
