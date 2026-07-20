import * as React from 'react'
import { cn } from './utils'

export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export const FormLabel = React.forwardRef<HTMLLabelElement, FormLabelProps>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn('block text-sm font-medium text-gray-700 mb-1', className)}
      {...props}
    />
  ),
)

FormLabel.displayName = 'FormLabel'
