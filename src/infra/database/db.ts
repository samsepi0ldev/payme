import { drizzle } from 'drizzle-orm/expo-sqlite'
import * as SQLite from 'expo-sqlite'
import * as schema from './schemas'

export function useDatabase() {
  const expo = SQLite.useSQLiteContext()
  const db = drizzle(expo, { schema })
  return { db }
}
