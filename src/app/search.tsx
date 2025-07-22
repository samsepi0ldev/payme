import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import colors from 'tailwindcss/colors'

import { Card } from '../shared/components/card'
import { Wrapper } from '../shared/components/wrapper'
import { cn } from '../shared/utils/cn'

const FILTER_TO_SEARCH = {
  status: [
    { key: 'pending', text: 'Pendente' },
    { key: 'paid', text: 'Liquidados' },
  ],
  type: [
    { key: 'customer', text: 'Cliente' },
    { key: 'sales', text: 'Venda' },
    { key: 'date', text: 'Data' },
  ],
} as const

type FilterKey = keyof typeof FILTER_TO_SEARCH

type FilterValues<K extends FilterKey> =
  (typeof FILTER_TO_SEARCH)[K][number]['key']

export default function Search() {
  const route = useRouter()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<FilterValues<'status'>>('pending')
  const [type, setType] = useState<FilterValues<'type'>>('sales')

  return (
    <Wrapper>
      <View className="h-14 flex-row items-center px-4">
        <TouchableOpacity
          onPress={route.back}
          className="size-12 items-center justify-center"
        >
          <MaterialIcons name="arrow-back" size={24} color={colors.zinc[100]} />
        </TouchableOpacity>
        <View className="border-b border-b-zinc-500 flex-1 flex-row items-center justify-between">
          <TextInput
            className="text-xl text-zinc-100 flex-1"
            placeholder="Pesquisar..."
            onChangeText={setSearch}
            value={search}
            placeholderTextColor={colors.zinc[600]}
            cursorColor={colors.violet[500]}
            selectionHandleColor={colors.violet[500]}
          />
          {search.trim() && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <MaterialIcons name="close" size={24} color={colors.white} />
            </TouchableOpacity>
          )}
        </View>
      </View>
      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="h-full px-4 gap-2 py-6"
        >
          {FILTER_TO_SEARCH.status.map(s => (
            <TouchableOpacity
              key={s.key}
              onPress={() => setStatus(s.key)}
              className={cn(
                'px-4 rounded-lg border border-zinc-500 items-center justify-center h-9',
                status === s.key && 'border-violet-700 bg-violet-500/30'
              )}
            >
              <Text className="text-zinc-200 font-medium">{s.text}</Text>
            </TouchableOpacity>
          ))}
          {FILTER_TO_SEARCH.type.map(t => (
            <TouchableOpacity
              key={t.key}
              onPress={() => setType(t.key)}
              className={cn(
                'px-4 rounded-lg border border-zinc-500 items-center justify-center h-9',
                type === t.key && 'border-violet-700 bg-violet-500/30'
              )}
            >
              <Text className="text-zinc-200 font-medium">{t.text}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView contentContainerClassName="p-4 gap-3 pb-20">
          {Array.from({ length: 10 }, (_, i) => (
            <TouchableOpacity onPress={() => route.push('/sale/1')} key={i}>
              <Card data={{ name: '1', createdAt: new Date() }} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </Wrapper>
  )
}
