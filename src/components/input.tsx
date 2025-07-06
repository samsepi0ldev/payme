import { useState, type ComponentProps } from "react";
import { TextInput } from "react-native";

import { cn } from "../utils/cn";

interface InputProps extends ComponentProps<typeof TextInput> {}

export function Input(props: InputProps) {
  const [onFocus, setOnFocus] = useState(false)

  return (
    <TextInput
      {...props}
      className={cn('w-full border rounded-2xl p-4 border-zinc-600 text-zinc-100 text-lg',
        onFocus && 'border-violet-500 border-2'
      )}
      placeholderTextColor='#ccc'
      onFocus={() => setOnFocus(true)}
      onBlur={() => setOnFocus(false)}
    />
  )
}
