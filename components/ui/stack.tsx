import * as React from 'react'
import { cn } from './utils'

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  spacing?: number | string
  direction?: 'row' | 'column'
  align?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline'
  justify?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly'
  flex?: string | number
}

export const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  ({ className, spacing, direction = 'column', align, justify, flex, style, ...props }, ref) => {
    const gapClass = typeof spacing === 'number'
      ? `gap-${spacing}`
      : spacing

    return (
      <div
        ref={ref}
        className={cn(
          'flex',
          direction === 'column' ? 'flex-col' : 'flex-row',
          gapClass && !gapClass.startsWith('gap-') && typeof spacing === 'string' ? '' : gapClass,
          className,
        )}
        style={{
          alignItems: align,
          justifyContent: justify,
          gap: typeof spacing === 'number' ? `${spacing * 0.25}rem` : spacing,
          flex: typeof flex === 'number' ? String(flex) : flex,
          ...style,
        }}
        {...props}
      />
    )
  },
)

Stack.displayName = 'Stack'
