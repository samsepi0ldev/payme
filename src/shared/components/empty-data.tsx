import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { Text, View } from 'react-native'
import colors from 'tailwindcss/colors'

export function EmptyData({ description, title }: EmptyData.Props) {
  return (
    <View className="flex-1 items-center justify-center px-10 bg-black">
      <MaterialIcons name="inbox" size={100} color={colors.violet[500]} />
      <Text className="text-4xl font-bold text-violet-500">{title}</Text>
      <Text className="text-lg text-violet-500 text-center">{description}</Text>
    </View>
  )
}

export namespace EmptyData {
  export interface Props {
    title: string
    description: string
  }
}
