import * as React from 'react'
import { cn } from './utils'

export interface WrapProps extends React.HTMLAttributes<HTMLDivElement> {
  spacing?: number | string
}

export const Wrap = React.forwardRef<HTMLDivElement, WrapProps>(
  ({ className, spacing, style, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-wrap', className)}
      style={{
        gap: typeof spacing === 'number' ? `${spacing * 0.25}rem` : spacing,
        ...style,
      }}
      {...props}
    />
  ),
)

Wrap.displayName = 'Wrap'
