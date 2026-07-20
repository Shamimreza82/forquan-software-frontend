import * as React from 'react'
import { cn } from './utils'

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label': string
  icon?: React.ReactNode
  variant?: 'solid' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, icon, variant = 'ghost', size = 'md', children, ...props }, ref) => {
    const sizeClass = size === 'sm' ? 'p-1.5' : size === 'lg' ? 'p-3' : 'p-2'
    const baseClass = 'inline-flex items-center justify-center rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
    const variantClass = variant === 'ghost' ? 'hover:bg-gray-100 text-gray-700' : variant === 'outline' ? 'border border-gray-300 hover:bg-gray-50' : 'bg-gray-900 text-white hover:bg-gray-800'

    return (
      <button
        ref={ref}
        className={cn(baseClass, variantClass, sizeClass, className)}
        {...props}
      >
        {icon}
        {children}
      </button>
    )
  },
)

IconButton.displayName = 'IconButton'
