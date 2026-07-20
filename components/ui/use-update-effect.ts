'use client'

import * as React from 'react'

export function useUpdateEffect(effect: React.EffectCallback, deps?: React.DependencyList) {
  const isFirst = React.useRef(true)

  React.useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false
      return
    }
    return effect()
  }, deps)
}
