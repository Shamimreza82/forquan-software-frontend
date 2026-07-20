import * as React from 'react'
import { cn } from './utils'

export interface CenterProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Center = React.forwardRef<HTMLDivElement, CenterProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex items-center justify-center', className)} {...props} />
  ),
)

Center.displayName = 'Center'
