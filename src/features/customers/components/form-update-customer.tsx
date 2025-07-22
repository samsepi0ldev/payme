import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'expo-router'
import { Controller, useForm } from 'react-hook-form'
import { KeyboardAvoidingView, Text, View } from 'react-native'
import Toast from 'react-native-toast-message'
import z from 'zod'
import { Button } from '../../../shared/components/button'
import { Input } from '../../../shared/components/input'
import { useUpdateCustomer } from '../api/mutations'

const customerSchema = z.object({
  name: z.string({ message: 'O campo nome é obrigatório' }).min(1),
})

type CreateCustomerType = z.infer<typeof customerSchema>

interface FormUpdateCustomerProps {
  customer: {
    id: number
    name: string
  }
}

export function FormUpdateCustomer({ customer }: FormUpdateCustomerProps) {
  const router = useRouter()
  const updateCustomer = useUpdateCustomer()
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateCustomerType>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      name: customer.name,
    },
  })

  function handleCreateCustomer(data: CreateCustomerType) {
    updateCustomer.mutate(
      {
        id: customer.id,
        name: data.name,
      },
      {
        onSuccess: (_, data) => {
          Toast.show({
            type: 'success',
            text1: 'Cliente atualizado',
            text2: `Debug: ${JSON.stringify(data)}`,
          })
        },
        onError: (error, _) => {
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: error.message,
          })
        },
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
