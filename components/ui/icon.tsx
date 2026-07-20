import * as React from 'react'
import { cn } from './utils'

export interface IconProps extends React.HTMLAttributes<HTMLElement> {
  as: React.ComponentType<any>
  boxSize?: number | string
}

export const Icon = React.forwardRef<HTMLElement, IconProps>(
  ({ as: Component, className, boxSize, style, ...props }, ref) => (
    <Component
      ref={ref}
      className={cn('inline-block', className)}
      style={{
        width: typeof boxSize === 'number' ? `${boxSize * 0.25}rem` : boxSize,
        height: typeof boxSize === 'number' ? `${boxSize * 0.25}rem` : boxSize,
        ...style,
      }}
      {...props}
    />
  ),
)

Icon.displayName = 'Icon'
