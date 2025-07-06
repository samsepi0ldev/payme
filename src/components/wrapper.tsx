import type React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

export function Wrapper ({ children }: { children?: React.ReactNode }) {
  return (
    <SafeAreaView className='flex-1 bg-zinc-900'>
      {children}
    </SafeAreaView>
  )
}
