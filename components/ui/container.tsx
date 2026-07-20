import * as React from 'react'
import { cn } from './utils'

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  maxW?: string
}

const maxWClasses: Record<string, string> = {
  'container.sm': 'max-w-container-sm',
  'container.md': 'max-w-container-md',
  'container.lg': 'max-w-container-lg',
  'container.xl': 'max-w-container-xl',
  'container.2xl': 'max-w-container-2xl',
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, maxW = 'container.lg', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('mx-auto w-full px-4', maxWClasses[maxW] || 'max-w-container-lg', className)}
        {...props}
      />
    )
  },
)

Container.displayName = 'Container'
