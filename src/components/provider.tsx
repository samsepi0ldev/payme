import type React from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { drizzle } from 'drizzle-orm/expo-sqlite'
import { openDatabaseSync, SQLiteProvider } from 'expo-sqlite'
import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator'
import { useDrizzleStudio } from 'expo-drizzle-studio-plugin'
import { View, Text, ScrollView } from 'react-native'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

import migrations from '../../drizzle/migrations'

const DATABASE_NAME = 'db.db'
const expoDb = openDatabaseSync(DATABASE_NAME)
const db = drizzle(expoDb)

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 2 } }
})

export function Provider({ children }: Provider.Props) {
  const { success, error } = useMigrations(db, migrations)
  useDrizzleStudio(expoDb)

  if (error) {
    return (
      <View>
        <Text>Migration error: {error.message}</Text>
      </View>
    )
  }

  if (!success) {
    return (
      <View>
        <Text>Migration is in progress...</Text>
      </View>
    )
  }

  return (
    <SQLiteProvider databaseName={DATABASE_NAME}>
      <QueryClientProvider client={queryClient}>
        <GestureHandlerRootView>
          <View className='flex-1 bg-zinc-900'>
            {children}
          </View>
        </GestureHandlerRootView>
      </QueryClientProvider>
    </SQLiteProvider>
  )
}

export namespace Provider {
  export interface Props {
    children?: React.ReactNode
  }
}
