import * as React from 'react'
import { cn } from './utils'

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  size?: string
}

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ as: Tag = 'h2', className, size, ...props }, ref) => (
    <Tag ref={ref} className={cn('font-heading font-bold', className)} {...props} />
  ),
)

Heading.displayName = 'Heading'
