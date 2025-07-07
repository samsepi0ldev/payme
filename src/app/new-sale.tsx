import React, { useEffect, useState } from 'react'
import { View, TouchableOpacity, Text, TextInput, Pressable } from 'react-native'
import colors from 'tailwindcss/colors'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker'

import { Wrapper } from '../components/wrapper'
import { useRouter } from 'expo-router'
import { Input } from '../components/input'
import { format } from 'date-fns'
import { useCreateDebt } from '../features/debits/api/mutations'

type RequestDataDebit = {
  customerId: number
  description: string
  amount: number
  createdAt: Date
}

export default function NewSale () {
  const router = useRouter()
  const [data, setData] = useState<RequestDataDebit | undefined>(undefined)
  const [dateIsVisible, setDateIsVisible] = useState(false)
  const createDebt = useCreateDebt()

  useEffect(() => {
    setData({ ...data, createdAt: new Date() })
  }, [])

  function createSale() {
      console.log('creating')
      createDebt.mutate(data, {
        onSuccess: () => router.replace('/')
      })
  }

  function onChangeData (_, selectedDate?: Date) {
    setDateIsVisible(false)

    if (selectedDate) {
      setData({ ...data, createdAt: selectedDate })
    }
  }

  return (
    <Wrapper>
      <View className='h-14 flex-row items-center px-4'>
        <TouchableOpacity
          onPress={router.back}
          className='size-12 items-center justify-center'>
          <MaterialIcons name='arrow-back' size={24} color={colors.zinc[100]} />
        </TouchableOpacity>
        <Text className='text-2xl text-zinc-100 ml-4'>Cadastrar Venda</Text>
      </View>
      <View className='p-4 gap-4'>
        <Input onChangeText={text => setData({ ...data, customerId: Number(text) })} placeholder='Nome do cliente' />
        <Input onChangeText={text => setData({ ...data, description: text })} placeholder='Descrição da venda' />
        <Input onChangeText={text => setData({ ...data, amount: Number(text) })} placeholder='R$ 0.0' />
        <Pressable onPress={() => setDateIsVisible(true)} className='border border-zinc-600 rounded-xl p-4 items-center justify-center'>
          <Text className='text-violet-500 text-lg'>
            {data?.createdAt 
              ? format(data.createdAt, "dd 'de' MMMM 'de' yyyy")
              : format(new Date(), "dd 'de' MMMM 'de' yyyy")
            }
          </Text>
        </Pressable>
        {dateIsVisible && (
          <View className='absolute inset-0 z-10 items-center justify-center'>
            <DateTimePicker
              value={data.createdAt}
              mode='date'
              onChange={onChangeData}            
            />
          </View>
        )}
        <TouchableOpacity onPress={createSale} className='p-4 w-full items-center justify-center bg-violet-500 rounded-xl'>
          <Text className='text-lg text-violet-100 font-bold'>
            Salvar
          </Text>
        </TouchableOpacity>
      </View>
    </Wrapper>
  )
}