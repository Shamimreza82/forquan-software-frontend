import * as React from 'react'
import { cn } from './utils'

export interface BoxProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType
}

export const Box = React.forwardRef<HTMLElement, BoxProps>(
  ({ as: Tag = 'div', className, ...props }, ref) => {
    return <Tag ref={ref} className={cn(className)} {...props} />
  },
)

Box.displayName = 'Box'
