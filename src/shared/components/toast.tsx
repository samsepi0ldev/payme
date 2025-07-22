import { Text, View } from 'react-native'
import { BaseToast, ErrorToast } from 'react-native-toast-message'

export const toastConfig = {
  success: props => (
    <BaseToast
      {...props}
      style={{
        borderRightColor: '#3f3f46',
        borderTopColor: '#3f3f46',
        borderBottomColor: '#3f3f46',
        borderLeftColor: '#10b981',
        backgroundColor: '#18181b',
        borderWidth: 1,
      }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 15,
        fontWeight: 'regular',
        color: '#f4f4f5',
      }}
      text2Style={{
        color: '#a1a1aa',
      }}
    />
  ),
  error: props => (
    <ErrorToast
      {...props}
      style={{
        borderRightColor: '#3f3f46',
        borderTopColor: '#3f3f46',
        borderBottomColor: '#3f3f46',
        borderLeftColor: '#ef4444',
        backgroundColor: '#18181b',
        borderWidth: 1,
      }}
      text1Style={{
        fontSize: 15,
        fontWeight: 'regular',
        color: '#f4f4f5',
      }}
      text2Style={{
        color: '#a1a1aa',
      }}
    />
  ),
  tomatoToast: ({ text1, props }) => (
    <View
      style={{
        height: 60,
        width: '100%',
        backgroundColor: 'tomato',
        justifyContent: 'center',
        paddingHorizontal: 15,
      }}
    >
      <Text style={{ color: 'white', fontWeight: 'bold' }}>{text1}</Text>
      <Text style={{ color: 'white', fontSize: 12 }}>{props.uuid}</Text>
    </View>
  ),
}
