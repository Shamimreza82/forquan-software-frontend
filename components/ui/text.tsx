import * as React from 'react'
import { cn } from './utils'

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType
}

export const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ as: Tag = 'p', className, ...props }, ref) => (
    <Tag ref={ref} className={cn('font-body', className)} {...props} />
  ),
)

Text.displayName = 'Text'
