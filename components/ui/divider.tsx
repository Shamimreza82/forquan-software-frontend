import * as React from 'react'
import { cn } from './utils'

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {}

export const Divider = React.forwardRef<HTMLHRElement, DividerProps>(
  ({ className, ...props }, ref) => (
    <hr ref={ref} className={cn('border-t border-gray-200 my-4', className)} {...props} />
  ),
)

Divider.displayName = 'Divider'
