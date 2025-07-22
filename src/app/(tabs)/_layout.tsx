import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import {
  TabList,
  TabSlot,
  Tabs,
  TabTrigger,
  type TabTriggerSlotProps,
} from 'expo-router/ui'
import type { ComponentProps, Ref } from 'react'
import { Pressable, View } from 'react-native'
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import colors from 'tailwindcss/colors'

type Icon = ComponentProps<typeof MaterialIcons>['name']

export type TabButtonProps = TabTriggerSlotProps & {
  icon?: Icon
  ref?: Ref<View>
}

function TabButton({ icon, children, isFocused, ...props }: TabButtonProps) {
  const activity = useDerivedValue(() =>
    isFocused
      ? withTiming(1, { duration: 200 })
      : withTiming(0, { duration: 200 })
  )

  const iconAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      activity.value,
      [0, 1],
      [1, 1.2],
      Extrapolation.CLAMP
    )

    const translateY = interpolate(
      activity.value,
      [0, 1],
      [1, 6],
      Extrapolation.CLAMP
    )

    return {
      transform: [{ scale }],
      top: translateY,
    }
  })

  const textAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      activity.value,
      [0, 1],
      [1, 0],
      Extrapolation.CLAMP
    )
    return {
      opacity,
    }
  })

  const animateOverlay = useAnimatedStyle(() => {
    const scale = interpolate(activity.value, [1, 0], [1, 0])
    return {
      transform: [{ scaleX: scale }],
    }
  })
  return (
    <Pressable {...props}>
      <View className="flex-col items-center justify-between gap-1 relative">
        <Animated.View
          style={animateOverlay}
          className="w-20 h-full absolute bg-violet-500/20 rounded-full"
        />
        <Animated.View style={iconAnimatedStyle}>
          <MaterialIcons
            size={24}
            name={icon}
            color={isFocused ? colors.violet[600] : colors.violet[100]}
          />
        </Animated.View>
        <Animated.Text
          className="text-xs text-violet-100"
          style={textAnimatedStyle}
        >
          {children}
        </Animated.Text>
      </View>
    </Pressable>
  )
}

export default function TabLayout() {
  const insets = useSafeAreaInsets()

  return (
    <View className="flex-1 bg-zinc-900">
      <Tabs>
        <TabSlot />
        <TabList
          className="bg-zinc-900 items-center px-8"
          style={{
            height: 56 + insets.bottom,
            paddingBottom: insets.bottom,
          }}
        >
          <TabTrigger name="index" href="/" asChild>
            <TabButton icon="monetization-on">Dividas</TabButton>
          </TabTrigger>
          <TabTrigger name="customers" href="/customers" asChild>
            <TabButton icon="group">Clientes</TabButton>
          </TabTrigger>
          <TabTrigger name="reports" href="/reports" asChild>
            <TabButton icon="bar-chart">Relatório</TabButton>
          </TabTrigger>
        </TabList>
      </Tabs>
    </View>
  )
}
