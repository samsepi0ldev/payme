import { LinearGradient } from 'expo-linear-gradient'
import { useEffect } from 'react'
import { View } from 'react-native'
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated'

interface SkeletonProps {
  width?: number
  height?: number
  radius?: number
}

export function Skeleton({
  width = 200,
  height = 20,
  radius = 8,
}: SkeletonProps) {
  const opacity = useSharedValue(0)
  useEffect(() => {
    opacity.value = withRepeat(withTiming(1, { duration: 600 }), -1, true)
  }, [opacity])

  const animatedStyle = useAnimatedStyle(() => {
    return { opacity: opacity.value }
  })
  return (
    <Animated.View
      className="bg-zinc-800 w-full"
      style={[animatedStyle, { height, borderRadius: radius }]}
    />
  )
}
