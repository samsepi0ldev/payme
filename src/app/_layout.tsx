import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import Toast from 'react-native-toast-message'

import '../../global.css'
import { Provider } from '../shared/components/provider'
import { toastConfig } from '../shared/components/toast'

export default function RootLayout() {
  return (
    <Provider>
      <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
      <StatusBar style="light" translucent />
      <Toast config={toastConfig} />
    </Provider>
  )
}
