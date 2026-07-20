import * as React from 'react'
import { cn } from './utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'ghost' | 'link'
  colorScheme?: 'primary' | 'secondary' | 'accent' | 'orange'
  size?: 'sm' | 'md' | 'lg'
  isDisabled?: boolean
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const colorClasses: Record<string, Record<string, string>> = {
  primary: {
    solid: 'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700',
    outline: 'border border-primary-500 text-primary-500 hover:bg-primary-50 active:bg-primary-100',
    ghost: 'text-primary-500 hover:bg-primary-50 active:bg-primary-100',
    link: 'text-primary-500 hover:text-primary-600 underline',
  },
  secondary: {
    solid: 'bg-secondary-500 text-white hover:bg-secondary-600 active:bg-secondary-700',
    outline: 'border border-secondary-500 text-secondary-500 hover:bg-secondary-50',
    ghost: 'text-secondary-500 hover:bg-secondary-50',
    link: 'text-secondary-500 hover:text-secondary-600 underline',
  },
  accent: {
    solid: 'bg-accent-500 text-white hover:bg-accent-600 active:bg-accent-700',
    outline: 'border border-accent-500 text-accent-500 hover:bg-accent-50',
    ghost: 'text-accent-500 hover:bg-accent-50',
    link: 'text-accent-500 hover:text-accent-600 underline',
  },
  orange: {
    solid: 'bg-orange-500 text-white hover:bg-orange-600 active:bg-orange-700',
    outline: 'border border-orange-500 text-orange-500 hover:bg-orange-50',
    ghost: 'text-orange-500 hover:bg-orange-50',
    link: 'text-orange-500 hover:text-orange-600 underline',
  },
}

const sizeClasses: Record<string, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-7 py-3 text-lg',
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'solid', colorScheme = 'primary', size = 'md', isDisabled, isLoading, leftIcon, rightIcon, children, ...props }, ref) => {
    const colorClass = colorClasses[colorScheme]?.[variant] || colorClasses.primary.solid
    const sizeClass = sizeClasses[size] || sizeClasses.md

    return (
      <button
        ref={ref}
        disabled={isDisabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
          colorClass,
          sizeClass,
          className,
        )}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
        {children}
        {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
      </button>
    )
  },
)

Button.displayName = 'Button'
