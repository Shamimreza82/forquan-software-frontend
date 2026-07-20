import * as React from 'react'
import { cn } from './utils'

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  colorScheme?: 'orange' | 'primary' | 'secondary' | 'accent'
  variant?: 'subtle' | 'solid'
  rounded?: string
}

const tagColorClasses: Record<string, Record<string, string>> = {
  orange: {
    subtle: 'bg-orange-50 text-orange-700 border-orange-200',
    solid: 'bg-orange-500 text-white border-orange-500',
  },
  primary: {
    subtle: 'bg-primary-50 text-primary-700 border-primary-200',
    solid: 'bg-primary-500 text-white border-primary-500',
  },
  secondary: {
    subtle: 'bg-secondary-50 text-secondary-700 border-secondary-200',
    solid: 'bg-secondary-500 text-white border-secondary-500',
  },
  accent: {
    subtle: 'bg-accent-50 text-accent-700 border-accent-200',
    solid: 'bg-accent-500 text-white border-accent-500',
  },
}

export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  ({ className, colorScheme = 'orange', variant = 'subtle', rounded = 'full', children, ...props }, ref) => {
    const colorClass = tagColorClasses[colorScheme]?.[variant] || tagColorClasses.orange.subtle
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center px-3 py-1 text-sm font-medium border',
          rounded === 'full' ? 'rounded-full' : 'rounded-md',
          colorClass,
          className,
        )}
        {...props}
      >
        {children}
      </span>
    )
  },
)

Tag.displayName = 'Tag'
