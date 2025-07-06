import { FlashList, type ListRenderItem, FlashListProps } from '@shopify/flash-list'
import React from 'react'
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native'

export const ListData = React.forwardRef((
  { data, renderItem, onScroll, ...props }: ListData.Props,
  ref: React.ForwardedRef<FlashList<any>>
) => {
  return (
    <FlashList
      ref={ref}
      data={data}
      renderItem={renderItem}
      estimatedItemSize={144.0}
      contentContainerStyle={{
        paddingHorizontal: 16,
        paddingBottom: 48,
      }}
      onScroll={onScroll}
      scrollEventThrottle={16}
      {...props}
    />
  )
})

export namespace ListData {
  export interface Props extends FlashListProps<any> {}
}
