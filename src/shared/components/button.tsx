import {
  Text,
  TouchableOpacity,
  type TouchableOpacityProps,
} from 'react-native'
import { cn } from '../utils/cn'

export function Button({ className, children, ...props }: Button.Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      className={cn(
        'p-4 w-full items-center justify-center bg-violet-500 rounded-xl',
        className,
        props.disabled && 'opacity-50'
      )}
      {...props}
    >
      <Text className="text-lg text-violet-100 font-bold">{children}</Text>
    </TouchableOpacity>
  )
}

export namespace Button {
  export interface Props extends TouchableOpacityProps {}
}
