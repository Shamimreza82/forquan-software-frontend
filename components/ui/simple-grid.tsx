import * as React from 'react'
import { cn } from './utils'

export interface SimpleGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: number | { base?: number; sm?: number; md?: number; lg?: number; xl?: number }
  spacing?: number | string
}

function getColumnsClass(columns: SimpleGridProps['columns']): string {
  if (typeof columns === 'number') {
    return `grid-cols-${columns}`
  }
  if (!columns) return ''
  const parts: string[] = []
  if (columns.base) parts.push(`grid-cols-${columns.base}`)
  if (columns.sm) parts.push(`sm:grid-cols-${columns.sm}`)
  if (columns.md) parts.push(`md:grid-cols-${columns.md}`)
  if (columns.lg) parts.push(`lg:grid-cols-${columns.lg}`)
  if (columns.xl) parts.push(`xl:grid-cols-${columns.xl}`)
  return parts.join(' ')
}

export const SimpleGrid = React.forwardRef<HTMLDivElement, SimpleGridProps>(
  ({ className, columns, spacing, style, ...props }, ref) => {
    const colClass = getColumnsClass(columns)
    return (
      <div
        ref={ref}
        className={cn('grid', colClass, className)}
        style={{
          gap: typeof spacing === 'number' ? `${spacing * 0.25}rem` : spacing,
          ...style,
        }}
        {...props}
      />
    )
  },
)

SimpleGrid.displayName = 'SimpleGrid'
