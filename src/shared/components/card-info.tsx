import { format } from 'date-fns'
import { Text, View } from 'react-native'

import { cn } from '../utils/cn'

interface CardInfoProps {
  description?: string
  date: Date
  amount: number
  payment?: boolean
}

export function CardInfo({
  amount,
  date,
  description,
  payment = false,
}: CardInfoProps) {
  return (
    <View className="flex-row justify-between p-4 rounded-xl bg-zinc-800/50 mb-4">
      <View className="gap-1">
        <Text className="font-bold text-white mb-2">
          {payment ? 'Pagamento' : 'Divida'}
        </Text>
        {description && (
          <Text className="font-bold text-white">{description}</Text>
        )}
        <Text className="text-white">
          {format(date, "dd 'de' MMMM 'de' yyyy")}
        </Text>
      </View>
      <Text className={cn('text-red-500', payment && 'text-violet-500')}>
        {Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL',
        }).format(amount)}
      </Text>
    </View>
  )
}
