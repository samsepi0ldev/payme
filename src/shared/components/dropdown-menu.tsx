import React from 'react'
import {
  TouchableOpacity,
  type TouchableOpacityProps,
  type ViewProps,
} from 'react-native'
import Animated, {
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated'
import { cn } from '../utils/cn'

interface DropdownMenuContextProps {
  open?: boolean
  onOpenChange?: () => void
}

export function useDropdownContext() {
  return React.useContext(DropdownMenuContext)
}

const DropdownMenuContext = React.createContext<
  DropdownMenuContextProps | undefined
>(undefined)

export const DropdownMenuRoot: React.FC<DropdownMenuRoot.Props> =
  function DropdownMenuRoot({ children }) {
    const [isOpened, setIsOpened] = React.useState(false)
    function onOpenChangeValue() {
      setIsOpened(!isOpened)
    }

    const { open, onOpenChange } = React.useMemo(
      () => ({
        open: isOpened,
        onOpenChange: onOpenChangeValue,
      }),
      // biome-ignore lint/correctness/useExhaustiveDependencies: <React Native>
      [isOpened, onOpenChangeValue]
    )
    React.useEffect(() => {
      console.log(isOpened)
    }, [isOpened])
    return (
      <DropdownMenuContext.Provider value={{ open, onOpenChange }}>
        {children}
      </DropdownMenuContext.Provider>
    )
  }

export namespace DropdownMenuRoot {
  export interface Props {
    open?: boolean
    defaultOpen?: boolean
    onOpenChange?: (open: boolean) => void
    children?: React.ReactNode
  }
}

interface ExpectedChildProps {
  className?: string
  onPress?: TouchableOpacityProps['onPress']
}

export const DropdownTrigger: React.FC<DropdownTrigger.Props> =
  function DropdownTrigger({ asChild = false, ...props }) {
    const context = useDropdownContext()
    if (asChild && React.isValidElement(props.children)) {
      const childProps = props.children.props as ExpectedChildProps

      return React.cloneElement(
        props.children as React.ReactElement<TouchableOpacityProps>,
        {
          onPress: context.onOpenChange,
          className: childProps.className,
        }
      )
    }
    return (
      <TouchableOpacity
        onPress={context.onOpenChange}
        className={cn('px-4 py-2 bg-violet-600 rounded-xl', props.className)}
      >
        {props.children}
      </TouchableOpacity>
    )
  }

export const DropdownContent: React.FC<DropdownContent.Props> =
  function DropdownContent(props) {
    const { open } = useDropdownContext()
    const progress = useDerivedValue(() =>
      !open
        ? withTiming(1, { duration: 200 })
        : withTiming(0, { duration: 200 })
    )

    const styledAnimated = useAnimatedStyle(() => {
      const scale = interpolate(progress.value, [0, 1], [1, 0])
      const opacity = interpolate(progress.value, [1, 0], [0, 1])
      return { opacity, transform: [{ scale }] }
    })

    return (
      <Animated.View
        style={[styledAnimated, { transformOrigin: 'top right' }]}
        className={cn(
          'absolute right-2 top-12 bg-zinc-800 border border-zinc-700 w-48 z-10 rounded-lg',
          props.className
        )}
      >
        {props.children}
      </Animated.View>
    )
  }

export namespace DropdownContent {
  export interface Props extends ViewProps {}
}

export namespace DropdownTrigger {
  export interface Props extends TouchableOpacityProps {
    asChild?: boolean
  }
}
