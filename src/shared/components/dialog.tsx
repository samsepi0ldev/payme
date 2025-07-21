import React, { useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { Host, Portal } from 'react-native-portalize'
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
} from 'react-native-reanimated'

import { cn } from '../utils/cn'

interface DialogContextProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const DialogContext = React.createContext<DialogContextProps | undefined>(
  undefined
)

function useDialogContext() {
  return React.useContext(DialogContext)
}

export const DialogRoot: React.FC<DialogRoot.Props> = function DialogRoot(
  props
) {
  const { children } = props

  const [stateOpen, setStateOpen] = useState(false)

  function handleOpenState(open: boolean) {
    setStateOpen(open)
  }

  const { open, onOpenChange } = React.useMemo(
    () => ({
      open: stateOpen,
      onOpenChange: handleOpenState,
    }),
    // biome-ignore lint/correctness/useExhaustiveDependencies: <Needed React Native>
    [stateOpen, handleOpenState]
  )

  return (
    <DialogContext.Provider
      value={{
        open,
        onOpenChange,
      }}
    >
      {children}
    </DialogContext.Provider>
  )
}

export namespace DialogRoot {
  export interface Props {
    open?: boolean
    defaultOpen?: boolean
    onOpenChange?: (open: boolean) => void
    children?: React.ReactNode
  }
}

export function DialogBackdrop() {
  const { open } = useDialogContext()
  const progress = useDerivedValue(() =>
    open ? withTiming(1, { duration: 1000 }) : withTiming(0, { duration: 1000 })
  )

  const backdropAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(progress.value, [1, 0], [1, 0])
    return { opacity }
  })

  return (
    <Animated.View
      style={backdropAnimatedStyle}
      className="absolute inset-0 bg-black/50 flex-1"
    />
  )
}

interface DialogPortalProps {
  children?: React.ReactNode
}

export function DialogPortal({ children }: DialogPortalProps) {
  return <Host style={{ flex: 1 }}>{children}</Host>
}

interface DialogContentProps {
  children?: React.ReactNode
}

export function DialogContent({ children }: DialogContentProps) {
  const { open } = useDialogContext()
  const progress = useDerivedValue(() =>
    !open ? withTiming(1) : withTiming(0)
  )
  const animated = useAnimatedStyle(() => {
    const scale = interpolate(
      progress.value,
      [0, 1],
      [1, 0.95],
      Extrapolation.CLAMP
    )
    return { transform: [{ scale }] }
  })

  const rootAnimated = useAnimatedStyle(() => {
    const opacity = interpolate(
      progress.value,
      [0, 1],
      [1, 0],
      Extrapolation.CLAMP
    )
    return { opacity }
  })

  return (
    open && (
      <Portal>
        <Animated.View
          style={rootAnimated}
          className="absolute inset-0 flex-1 items-center justify-center"
        >
          <DialogBackdrop />
          <Animated.View
            style={animated}
            className="bg-zinc-800 p-6 rounded-xl w-10/12 gap-4 pointer-events-auto"
          >
            {children}
          </Animated.View>
        </Animated.View>
      </Portal>
    )
  )
}

interface DialogTriggerProps extends React.ComponentProps<typeof View> {
  children?: React.ReactNode
}

export function DialogTrigger({ children, ...props }: DialogTriggerProps) {
  const { onOpenChange } = useDialogContext()
  return (
    <TouchableOpacity onPress={() => onOpenChange(true)}>
      <View className="size-12 items-center justify-center">{children}</View>
    </TouchableOpacity>
  )
}

interface DialogTriggerProps extends React.ComponentProps<typeof View> {
  children?: React.ReactNode
}

export function DialogClose({
  children,
  className,
  ...props
}: DialogTriggerProps) {
  const { onOpenChange } = useDialogContext()
  return (
    <TouchableOpacity
      className={cn(className)}
      onPress={() => onOpenChange(false)}
    >
      {children}
    </TouchableOpacity>
  )
}
