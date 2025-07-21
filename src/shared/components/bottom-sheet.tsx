import React, { useEffect, useState } from 'react'
import {
  Dimensions,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  type ViewProps,
} from 'react-native'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

import { cn } from '../utils/cn'

const { height: SCREEN_HEIGHT } = Dimensions.get('window')

interface BottomSheetContextProps {
  open?: boolean
  onChangeOpen: (open: boolean) => void
}

const BottomSheetContext = React.createContext<
  BottomSheetContextProps | undefined
>(undefined)

export function useBottomSheet() {
  return React.useContext(BottomSheetContext)
}

export function BottomSheetRoot({ children }: BottomSheetRoot.Props) {
  const [isVisible, setIsVisible] = useState(false)

  function handleChangeOpen(open: boolean) {
    setIsVisible(open)
  }

  const { onChangeOpen, open } = React.useMemo(
    () => ({
      open: isVisible,
      onChangeOpen: handleChangeOpen,
    }),
    // biome-ignore lint/correctness/useExhaustiveDependencies: <Needed as ReactNative>
    [isVisible, handleChangeOpen]
  )

  return (
    <BottomSheetContext.Provider value={{ onChangeOpen, open }}>
      {children}
    </BottomSheetContext.Provider>
  )
}

export namespace BottomSheetRoot {
  export type Props = {
    children?: React.ReactNode
  }
}

export function BottomSheetBackdrop({
  progress,
  snapHeight = SCREEN_HEIGHT * 0.4,
}: BottomSheetBackdrop.Props) {
  const { open, onChangeOpen } = useBottomSheet()

  const backdropAnimated = useAnimatedStyle(() => {
    const opacity = interpolate(
      progress.value,
      [SCREEN_HEIGHT, SCREEN_HEIGHT - snapHeight],
      [0, 0.5],
      Extrapolation.CLAMP
    )
    return { opacity }
  })
  return (
    open && (
      <TouchableWithoutFeedback onPress={() => onChangeOpen(false)}>
        <Animated.View
          style={backdropAnimated}
          className="bg-black absolute inset-0"
        />
      </TouchableWithoutFeedback>
    )
  )
}

export namespace BottomSheetBackdrop {
  export type Props = {
    progress: SharedValue<number>
    snapHeight?: number
  }
}

export function BottomSheetContent({
  snapHeight = SCREEN_HEIGHT * 0.4,
  className,
  children,
  ...props
}: BottomSheetContent.Props) {
  const { open, onChangeOpen } = useBottomSheet()
  const translateY = useSharedValue(SCREEN_HEIGHT)
  const [snapHeightPoint, setSnapHeightPoint] = useState(snapHeight)

  const FIXED_PADDING_Y = 40 * 2

  useEffect(() => {
    if (!open) {
      translateY.value = withTiming(SCREEN_HEIGHT, { duration: 300 })
      return
    }
    translateY.value = withTiming(SCREEN_HEIGHT - snapHeightPoint, {
      duration: 300,
    })
  }, [open, snapHeightPoint, translateY])

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    height: SCREEN_HEIGHT,
  }))

  const panGesture = Gesture.Pan()
    .activeOffsetY(10)
    .failOffsetY(-10)
    .onUpdate(event => {
      if (event.translationY > 0) {
        translateY.value = SCREEN_HEIGHT - snapHeightPoint + event.translationY
      }
    })
    .onEnd(event => {
      if (event.translationY > 100) {
        translateY.value = withTiming(SCREEN_HEIGHT, { duration: 200 })
        runOnJS(onChangeOpen)(false)
      } else {
        translateY.value = withTiming(SCREEN_HEIGHT - snapHeightPoint, {
          duration: 200,
        })
      }
    })

  return (
    <>
      {open && <BottomSheetBackdrop progress={translateY} />}
      <GestureDetector gesture={panGesture}>
        <Animated.View
          style={animatedStyle}
          className={cn(
            'absolute bottom-0 flex-1 w-full bg-zinc-800 rounded-t-2xl p-4 pb-10',
            className
          )}
          {...props}
        >
          <View
            onLayout={e =>
              setSnapHeightPoint(e.nativeEvent.layout.height + FIXED_PADDING_Y)
            }
          >
            {children}
          </View>
        </Animated.View>
      </GestureDetector>
    </>
  )
}

export namespace BottomSheetContent {
  export interface Props extends ViewProps {
    children?: React.ReactNode
    snapHeight?: number
  }
}

export function BottomSheetClose({
  className,
  ...props
}: BottomSheetTrigger.Props) {
  const { onChangeOpen } = useBottomSheet()
  return (
    <TouchableOpacity
      onPress={() => onChangeOpen(false)}
      className={cn('z-10', className)}
      {...props}
    ></TouchableOpacity>
  )
}

export namespace BottomSheetClose {
  export interface Props extends ViewProps {
    children?: React.ReactNode
  }
}

export function BottomSheetTrigger({
  className,
  ...props
}: BottomSheetTrigger.Props) {
  const { onChangeOpen } = useBottomSheet()
  return (
    <TouchableWithoutFeedback onPress={() => onChangeOpen(true)}>
      <View className={cn(className)} {...props} />
    </TouchableWithoutFeedback>
  )
}

export namespace BottomSheetTrigger {
  export interface Props extends ViewProps {
    children?: React.ReactNode
  }
}
