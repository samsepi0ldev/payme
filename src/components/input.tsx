import { type ComponentProps, useState } from 'react'
import { TextInput } from 'react-native'

import { cn } from '../utils/cn'

interface InputProps extends ComponentProps<typeof TextInput> {
  error?: boolean
}

export function Input({ className, error = false, ...props }: InputProps) {
  const [onFocus, setOnFocus] = useState(false)

  return (
    <TextInput
      {...props}
      className={cn(
        className,
        'w-full border rounded-2xl p-4 border-zinc-600 text-zinc-100 text-lg',
        onFocus && 'border-violet-500',
        error && 'border-red-400'
      )}
      placeholderTextColor="#ccc"
      onFocus={() => setOnFocus(true)}
      onBlur={() => setOnFocus(false)}
    />
  )
}
