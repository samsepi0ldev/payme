import type React from 'react'
import { SafeAreaView } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export function Wrapper({ children }: { children?: React.ReactNode }) {
  const insets = useSafeAreaInsets()
  return (
    <SafeAreaView
      className="flex-1 bg-zinc-900"
      style={{
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      }}
    >
      {children}
    </SafeAreaView>
  )
}
