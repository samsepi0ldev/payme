import React, { useState } from 'react'
import { View, TouchableOpacity, Text, TextInput } from 'react-native'
import colors from 'tailwindcss/colors'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'

import { Wrapper } from '../components/wrapper'
import { useRouter } from 'expo-router'
import { Input } from '../components/input'

export default function NewSale () {
  const router = useRouter()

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
        <Input placeholder='Nome do cliente' />
        <Input placeholder='Descrição da venda' />
        <Input placeholder='R$ 0.0' />
        <View className='border border-zinc-600 rounded-xl p-4 items-center justify-center'>
          <Text className='text-violet-500 text-lg'>2 de julho de 2025</Text>
        </View>
        <TouchableOpacity className='p-4 w-full items-center justify-center bg-violet-500 rounded-xl'>
          <Text className='text-lg text-violet-100 font-bold'>
            Salvar
          </Text>
        </TouchableOpacity>
      </View>
    </Wrapper>
  )
}