import { View, Text, TouchableOpacity, Pressable, type ViewProps } from 'react-native'
import
Animated, {
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
  Easing,
  withDelay,
  withSpring,
  Extrapolation
} from 'react-native-reanimated'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import * as React from 'react'
import { Link, useRouter } from 'expo-router'

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity)

export function FloatActionButton() {
  const router = useRouter()
  const isOpened = useSharedValue(false)
  const firstValue = useSharedValue(0)
  const firstWidthValue = useSharedValue(48)
  const secondValue = useSharedValue(0)
  const secondWidthValue = useSharedValue(48)
  const progress = useDerivedValue(() =>
    isOpened.value ? withTiming(1) : withTiming(0)
  )
  const opacity = useSharedValue(0)

  const options = {
    duration: 500,
    easing: Easing.bezier(0.68, -0.6, 0.32, 1.6)
  }

  function handlePress() {
    if (isOpened.value) {
      firstWidthValue.value = withTiming(48, { duration: 100 }, finish => {
        if (finish) {
          firstValue.value = withTiming(0, options)
        }
      })
      secondWidthValue.value = withTiming(48, { duration: 100 }, finish => {
        if (finish) {
          secondValue.value = withDelay(50, withTiming(0, options))
        }
      })
      opacity.value = withTiming(0, { duration: 100 })
    } else {
      firstValue.value = withDelay(100, withSpring(56))
      firstWidthValue.value = withDelay(800, withSpring(150))
      secondValue.value = withDelay(150, withSpring(112))
      secondWidthValue.value = withDelay(1000, withSpring(150))
      opacity.value = withDelay(1000, withSpring(1))
    }
    isOpened.value = !isOpened.value
  }

  const firstAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      firstValue.value,
      [0, 56],
      [0, 1],
      Extrapolation.CLAMP
    )
    return {
      width: firstWidthValue.value,
      bottom: firstValue.value,
      transform: [{ scale }]
    }
  })

  const secondAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      secondValue.value,
      [0, 112],
      [0, 1],
      Extrapolation.CLAMP
    )
    return {
      width: secondWidthValue.value,
      bottom: secondValue.value,
      transform: [{ scale }]
    }
  })

  const textOpacityAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value
    }
  })

  const progressAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${progress.value * 45}deg` }]
    }
  })

  return (
    <View className='absolute bottom-4 right-4'>
      <AnimatedTouchable
        onPress={() => router.push('/new-sale')}
        style={secondAnimatedStyle}
        activeOpacity={0.9}
        className='absolute right-0 bg-violet-500 size-14 rounded-full flex-row items-center overflow-hidden'
      >
        <View className='size-14 items-center justify-center'>
          <MaterialIcons name='monetization-on' size={16} color='white' />
        </View>

        <Animated.Text
          style={textOpacityAnimatedStyle}
          className='text-violet-100 font-bold'
        >
          Venda
        </Animated.Text>
      </AnimatedTouchable>

      <AnimatedTouchable
        onPress={() => router.push('/new-customer')}
        style={firstAnimatedStyle}
        activeOpacity={0.9}
        className='absolute right-0 bg-violet-500 size-14 rounded-full flex-row items-center overflow-hidden'
      >
        <View className='size-14 items-center justify-center'>
          <MaterialIcons name='supervised-user-circle' size={16} color='white' />
        </View>

        <Animated.Text
          style={textOpacityAnimatedStyle}
          className='text-violet-100 font-bold'
        >
          Cliente
        </Animated.Text>
      </AnimatedTouchable>
      <Pressable
        onPress={handlePress}
      >
        <Animated.View
          style={progressAnimatedStyle}
          className='bg-violet-500 size-14 rounded-full items-center justify-center'
        >
          <MaterialIcons name='add' size={16} color='white' />
        </Animated.View>
      </Pressable>
    </View>
  )
}
