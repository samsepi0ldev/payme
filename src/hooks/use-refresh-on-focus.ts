import { useFocusEffect } from "expo-router";
import React from "react";

export function useRefreshOnFocus (refetch: () => void) {
  const hasMounted = React.useRef(false)

  useFocusEffect(
    React.useCallback(() => {
      if (!hasMounted.current) {
        hasMounted.current = true
        return
      }
      refetch()
    }, [refetch])
  )
}
