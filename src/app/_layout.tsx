import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'

import '../../global.css'
import { Provider } from '../components/provider'

export default function RootLayout() {
  return (
    <Provider>
      <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name='(tabs)' />
      </Stack>
      <StatusBar
        style='light'
        translucent
      />
    </Provider>
  )
}
