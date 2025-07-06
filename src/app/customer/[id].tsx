import { useGlobalSearchParams, useLocalSearchParams, useRouter } from 'expo-router'
import { View, Text, TouchableOpacity, ScrollView, TouchableNativeFeedback } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'

import { Wrapper } from '../../components/wrapper'
import colors from 'tailwindcss/colors'
import { CardInfo } from '../../components/card-info'
import { DialogClose, DialogContent, DialogPortal, DialogRoot, DialogTrigger } from '../../components/dialog'
import { BottomSheetClose, BottomSheetContent, BottomSheetRoot, BottomSheetTrigger } from '../../components/bottom-sheet'
import { Input } from '../../components/input'
import { useState } from 'react'
import { cn } from '../../utils/cn'
import { Button } from '../../components/button'

export default function Customer() {
  const router = useRouter()
  const local = useLocalSearchParams()

  const [activeTransaction, setActiveTransaction] = useState<'payment' | 'debt'>('payment')

  return (
    <Wrapper>
      <BottomSheetRoot>
        <DialogRoot>

          <View className='h-14 flex-row items-center justify-between px-4'>
            <View className='flex-row items-center gap-4'>
              <TouchableOpacity
                onPress={router.back}
                className='size-12 items-center justify-center'>
                <MaterialIcons name='arrow-back' size={24} color={colors.zinc[100]} />
              </TouchableOpacity>
              <Text className='text-2xl text-white'>Fulano</Text>
            </View>
            <View className='flex-row items-center'>

              <BottomSheetTrigger className='size-12 items-center justify-center'>
                <MaterialIcons name='edit' size={24} color={colors.white} />
              </BottomSheetTrigger>

              <DialogTrigger>
                <MaterialIcons name='delete' size={24} color={colors.white} />
              </DialogTrigger>
            </View>
          </View>
          <View className='gap-10 mt-4'>
            <View className='items-center justify-center'>
              <Text className='text-2xl text-white font-bold'>Fulano</Text>
              <Text className='text-white'>27 de julho de 2025</Text>
            </View>
            <View className='flex-row items-center justify-evenly'>
              <View className='items-center justify-center'>
                <Text className='text-white'>Restante</Text>
                <Text className='text-2xl text-violet-500 font-bold'>R$ 250,00</Text>
              </View>
              <View className='items-center justify-center'>
                <Text className='text-white'>Divida</Text>
                <Text className='text-2xl text-white font-bold'>R$ 250,00</Text>
              </View>
            </View>
            <Text className='text-white mx-auto'>Movimentos</Text>
          </View>
          <ScrollView contentContainerClassName='gap-4 px-8 pb-10 pt-10'>
            <CardInfo
              amount={50}
              date='27 de junho de 2025'
              description='Desbloqueio A11'
              payment
            />
            <CardInfo
              amount={100}
              description='Desbloqueio A11'
              date='27 de junho de 2025'
            />
          </ScrollView>

          <BottomSheetRoot>
            <BottomSheetTrigger className='absolute bottom-10 right-10 bg-violet-500 p-4 rounded-2xl'>
              <MaterialIcons name='add' size={24} color={colors.white} />
            </BottomSheetTrigger>
            <BottomSheetContent>
              <View className='gap-4 pt-4'>
                <Text className='text-white font-semibold text-2xl text-center'>Novo movimento</Text>
                <View className='w-full h-12 flex-row items-center rounded-full overflow-hidden border border-zinc-500 mt-4'>
                  <TouchableNativeFeedback onPress={() => setActiveTransaction('payment')}>
                    <View className={cn(
                      'items-center justify-center flex-row gap-2 flex-1 h-full px-4',
                      activeTransaction === 'payment' ? 'bg-violet-500/50' : undefined
                    )}>
                      <MaterialIcons name='add' size={16} color={colors.white} />
                      <Text className='text-white text-lg'>Pagamento</Text>
                    </View>
                  </TouchableNativeFeedback>
                  <View className='w-px h-full bg-zinc-500' />
                  <TouchableNativeFeedback onPress={() => setActiveTransaction('debt')}>
                    <View className={cn(
                      'items-center justify-center flex-row gap-2 flex-1 h-full px-4',
                      activeTransaction === 'debt' ? 'bg-violet-500/50' : undefined
                    )}>
                      <MaterialIcons name='remove' size={16} color={colors.white} />
                      <Text className='text-white text-lg'>Divida</Text>
                    </View>
                  </TouchableNativeFeedback>
                </View>
                {activeTransaction === 'debt' ? (
                  <>
                    <Input placeholder='R$ 0.00' />
                    <Input placeholder='Descrição' />
                  </>
                ) : (
                  <Input placeholder='R$ 0.00' />
                )}
                <Button>
                  Salvar
                </Button>
              </View>
            </BottomSheetContent>
          </BottomSheetRoot>

          <DialogPortal>
            <DialogContent>
              <Text className='text-xl text-white'>Deletar cliente</Text>
              <Text className='text-zinc-500'>Voce esta presta a excluir seu cliente permanentemente automaticamente todas dividas desse cliente serão deletadas!</Text>
              <View className='flex-row items-center justify-end gap-5'>
                <DialogClose>
                  <Text className='text-lg text-violet-500'>Cancelar</Text>
                </DialogClose>
                <TouchableOpacity>
                  <Text className='text-lg text-violet-500'>Excluir</Text>
                </TouchableOpacity>
              </View>
            </DialogContent>
          </DialogPortal>
        </DialogRoot>
        <BottomSheetContent>
          <View className='gap-4'>
            <Text className='text-2xl font-semibold text-white text-center'>Editar Cliente</Text>
            <Input placeholder='Nome' />
            
            <Button>
              Atualizar
            </Button>
          </View>
        </BottomSheetContent>
      </BottomSheetRoot>
    </Wrapper>
  )
}
