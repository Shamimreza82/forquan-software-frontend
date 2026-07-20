import * as React from 'react'
import { cn } from './utils'

export interface FlexProps extends React.HTMLAttributes<HTMLDivElement> {
  align?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline'
  justify?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly'
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse'
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse'
  gap?: number | string
  flex?: string | number
}

export const Flex = React.forwardRef<HTMLDivElement, FlexProps>(
  ({ className, align, justify, direction, wrap, gap, flex, style, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('flex', className)}
        style={{
          ...style,
          alignItems: align,
          justifyContent: justify,
          flexDirection: direction,
          flexWrap: wrap,
          gap: typeof gap === 'number' ? `${gap * 0.25}rem` : gap,
          flex: typeof flex === 'number' ? String(flex) : flex,
        }}
        {...props}
      />
    )
  },
)

Flex.displayName = 'Flex'
