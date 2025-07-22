import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { useRouter } from 'expo-router'
import { Text, TouchableOpacity, View } from 'react-native'
import colors from 'tailwindcss/colors'

import { FormCreateCustomer } from '../features/customers/components/form-create-customer'
import { Wrapper } from '../shared/components/wrapper'

export default function NewSale() {
  const router = useRouter()

  return (
    <Wrapper>
      <View className="h-14 flex-row items-center px-4">
        <TouchableOpacity
          onPress={router.back}
          className="size-12 items-center justify-center"
        >
          <MaterialIcons name="arrow-back" size={24} color={colors.zinc[100]} />
        </TouchableOpacity>
        <Text className="text-2xl text-zinc-100 ml-4">Cadastrar Cliente</Text>
      </View>
      <FormCreateCustomer />
    </Wrapper>
  )
}
