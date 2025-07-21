import { format } from 'date-fns'
import { Text, View } from 'react-native'

export function Card({ data }: Card.Props) {
  return (
    <View className="bg-zinc-800/30 p-4 rounded-2xl flex-row gap-4 mb-4">
      <View className="bg-violet-500 rounded-full size-14 items-center justify-center">
        <Text className="text-violet-100 font-bold text-2xl">
          {data.name.charAt(0)}
        </Text>
      </View>
      <View>
        <Text className="font-bold text-lg text-white">{data.name}</Text>
        {data.description && (
          <Text className="text-lg text-white">{data.description}</Text>
        )}
        <Text className="text-lg text-white">
          {format(data.createdAt, "dd 'de' MMMM 'de' yyyy")}
        </Text>
      </View>
      <Text className="font-bold text-violet-500 text-xl ml-auto">
        {Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL',
        }).format(data.debt ?? data.amount)}
      </Text>
    </View>
  )
}

export namespace Card {
  export interface Props {
    data: {
      name: string
      debt?: number
      description?: string
      amount?: number
      createdAt: Date
    }
  }
}
