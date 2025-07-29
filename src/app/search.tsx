import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'expo-router'
import { debounce } from 'lodash'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import colors from 'tailwindcss/colors'
import z from 'zod'

import { Card } from '../shared/components/card'
import { Wrapper } from '../shared/components/wrapper'
import { useSearch } from '../shared/hooks/use-search'
import { cn } from '../shared/utils/cn'

const FILTER_TO_SEARCH = {
  status: [
    { key: 'pending', text: 'Pendente' },
    { key: 'paid', text: 'Liquidados' },
  ],
  type: [
    { key: 'customer', text: 'Cliente' },
    { key: 'sale', text: 'Venda' },
    { key: 'date', text: 'Data' },
  ],
} as const

const searchSchema = z.object({
  name: z.string(),
  status: z.enum(['pending', 'paid']).default('pending'),
  type: z.enum(['customer', 'sale', 'date']).default('sale'),
})

type SearchType = z.infer<typeof searchSchema>

export default function Search() {
  const route = useRouter()
  const [searchParamsData, setSearchParamsData] = useState('')

  const { data } = useSearch(searchParamsData)

  const {
    control,
    formState: { isValid },
    getValues,
    resetField,
    watch,
  } = useForm<SearchType>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      name: '',
      status: 'pending',
      type: 'sale',
    },
  })

  const watchedValues = watch()

  const executeSearch = useCallback(() => {
    if (isValid) {
      const { name, status, type } = getValues()
      if (type === 'sale') {
        return setSearchParamsData(`${status}:${type}`)
      }
      setSearchParamsData(type === 'date' ? type : `${name}:${type}`)
    }
  }, [getValues, isValid])

  const debouncedSearch = useMemo(
    () => debounce(executeSearch, 300),
    [executeSearch]
  )

  useEffect(() => {
    return () => debouncedSearch.cancel()
  }, [debouncedSearch])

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
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="text-xl text-zinc-100 flex-1"
                placeholder="Pesquisar..."
                onChangeText={text => {
                  onChange(text)
                  debouncedSearch()
                }}
                value={value}
                placeholderTextColor={colors.zinc[600]}
                cursorColor={colors.violet[500]}
                selectionHandleColor={colors.violet[500]}
              />
            )}
          />
          {watchedValues?.name?.trim() && (
            <TouchableOpacity onPress={() => resetField('name')}>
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
          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <>
                {FILTER_TO_SEARCH.status.map(s => (
                  <TouchableOpacity
                    key={s.key}
                    activeOpacity={0.6}
                    onPress={() => {
                      field.onChange(s.key)
                      debouncedSearch()
                    }}
                    className={cn(
                      'px-4 rounded-lg border border-zinc-500 items-center justify-center h-9',
                      field.value === s.key &&
                        'border-violet-700 bg-violet-500/30'
                    )}
                  >
                    <Text className="text-zinc-200 font-medium">{s.text}</Text>
                  </TouchableOpacity>
                ))}
              </>
            )}
          />
          <Controller
            control={control}
            name="type"
            render={({ field }) => (
              <>
                {FILTER_TO_SEARCH.type.map(t => (
                  <TouchableOpacity
                    key={t.key}
                    activeOpacity={0.6}
                    onPress={() => {
                      field.onChange(t.key)
                      debouncedSearch()
                    }}
                    className={cn(
                      'px-4 rounded-lg border border-zinc-500 items-center justify-center h-9',
                      field.value === t.key &&
                        'border-violet-700 bg-violet-500/30'
                    )}
                  >
                    <Text className="text-zinc-200 font-medium">{t.text}</Text>
                  </TouchableOpacity>
                ))}
              </>
            )}
          />
        </ScrollView>

        <ScrollView contentContainerClassName="p-4 gap-3 pb-20">
          {data?.map(item => (
            <TouchableOpacity
              onPress={() => route.push(`/${item.key}/${item.id}`)}
              key={item.id}
            >
              <Card
                data={{
                  name: item.name ?? item.description,
                  amount: item.amount ?? item.debt,
                  createdAt: item.createdAt,
                }}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </Wrapper>
  )
}
