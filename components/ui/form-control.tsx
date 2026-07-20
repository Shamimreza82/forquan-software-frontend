import * as React from 'react'
import { cn } from './utils'

export interface FormControlProps extends React.HTMLAttributes<HTMLDivElement> {
  isRequired?: boolean
  isInvalid?: boolean
}

export const FormControl = React.forwardRef<HTMLDivElement, FormControlProps>(
  ({ className, isRequired, isInvalid, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('mb-4', isInvalid && 'text-red-500', className)}
      {...props}
    />
  ),
)

FormControl.displayName = 'FormControl'
