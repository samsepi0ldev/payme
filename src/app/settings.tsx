import { MaterialIcons } from '@expo/vector-icons'
import * as DocumentPicker from 'expo-document-picker'
import * as FileSystem from 'expo-file-system'
import { useRouter } from 'expo-router'
import { shareAsync } from 'expo-sharing'
import * as SQLite from 'expo-sqlite'
import {
  Alert,
  Text,
  TouchableNativeFeedback,
  TouchableOpacity,
  View,
} from 'react-native'
import colors from 'tailwindcss/colors'
import { Wrapper } from '../shared/components/wrapper'

const DATABASE_NAME = 'db.db'
const db = SQLite.openDatabaseAsync(DATABASE_NAME)

export default function Settings() {
  const router = useRouter()
  const dbPath = `${FileSystem.documentDirectory}SQLite/${DATABASE_NAME}`

  async function saveFile(uri: string, mimetype: string, filename: string) {
    const permissions =
      await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync()
    if (permissions.granted) {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      })

      await FileSystem.StorageAccessFramework.createFileAsync(
        permissions.directoryUri,
        filename,
        mimetype
      )
        .then(async uri => {
          await FileSystem.writeAsStringAsync(uri, base64, {
            encoding: FileSystem.EncodingType.Base64,
          })
        })
        .catch(e => Alert.alert('Erro', 'Ocorreu um erro ao salvar o arquivo.'))
    } else {
      shareAsync(uri)
    }
  }

  async function restoreDatabase() {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        copyToCacheDirectory: false,
        type: [
          'application/octet-stream',
          'application/x-sqlite3',
          'application/vnd.sqlite3',
        ],
      })
      if (result.canceled) {
        Alert.alert(
          'Restauração cancelada',
          'A seleção do arquivo foi cancelada.'
        )
        return
      }
      const backupUri = result.assets[0].uri
      const dbDir = `${FileSystem.documentDirectory}SQLite}`

      await FileSystem.makeDirectoryAsync(dbDir, { intermediates: true })

      await FileSystem.copyAsync({
        from: backupUri,
        to: dbPath,
      })
      Alert.alert('Sucesso', 'O banco de dados foi restaurado com sucesso!')
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao restaurar o banco de dados.')
    }
  }

  async function exportDatabase() {
    const timestamp = Date.now()
    const filename = `backup-${timestamp}.db`
    const mimetype = 'application/octet-stream'
    const backupUri = `${FileSystem.documentDirectory}filename`

    try {
      const fileInfo = await FileSystem.getInfoAsync(dbPath)
      if (fileInfo.exists) {
        await FileSystem.copyAsync({
          from: dbPath,
          to: backupUri,
        })

        saveFile(backupUri, mimetype, filename)
      } else {
        Alert.alert('Erro', 'Arquivo do banco de dados não encontrado.')
      }
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um problema ao exportar o banco de dados.')
    }
  }
  return (
    <Wrapper>
      <View className="h-14 flex-row items-center px-4">
        <TouchableOpacity
          onPress={router.back}
          className="size-12 items-center justify-center"
        >
          <MaterialIcons name="arrow-back" size={24} color={colors.zinc[100]} />
        </TouchableOpacity>
        <Text className="text-2xl text-zinc-100 ml-4">Configurações</Text>
      </View>
      <View className="flex-1 pt-10">
        <TouchableNativeFeedback onPress={exportDatabase}>
          <View className="gap-2 px-4">
            <Text className="text-white font-black">Salvar como backup</Text>
            <Text className="text-zinc-500 font-bold">
              Exportar a base de dados para armazenamento externo
            </Text>
          </View>
        </TouchableNativeFeedback>
        <View className="h-px w-full bg-zinc-500 my-4" />
        <TouchableNativeFeedback onPress={restoreDatabase}>
          <View className="gap-2 px-4">
            <Text className="text-white font-black">Restaurar backup</Text>
            <Text className="text-zinc-500 font-bold">
              Importar a base de dados do armazenamento externo
            </Text>
          </View>
        </TouchableNativeFeedback>
      </View>
    </Wrapper>
  )
}
