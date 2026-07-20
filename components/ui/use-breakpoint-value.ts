'use client'

import * as React from 'react'

const breakpoints = {
  base: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

type Breakpoint = keyof typeof breakpoints

export function useBreakpointValue<T>(values: Record<Breakpoint, T> | T[]): T | undefined {
  const resolveValue = React.useCallback(() => {
    if (Array.isArray(values)) {
      const width = window.innerWidth
      const breakpointKeys = Object.keys(breakpoints) as Breakpoint[]
      for (let i = breakpointKeys.length - 1; i >= 0; i--) {
        if (width >= breakpoints[breakpointKeys[i]]) {
          return values[Math.min(i, values.length - 1)]
        }
      }
      return values[0]
    }

    const width = window.innerWidth
    const keys = Object.keys(values) as Breakpoint[]
    let result: T | undefined

    for (const key of keys) {
      if (width >= breakpoints[key]) {
        result = values[key]
      }
    }

    return result
  }, [values])

  const [value, setValue] = React.useState<T | undefined>(undefined)

  React.useEffect(() => {
    setValue(resolveValue())
    const onResize = () => setValue(resolveValue())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [resolveValue])

  return value
}
