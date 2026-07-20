import * as React from 'react'
import { cn } from './utils'

export interface AvatarProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  size?: 'sm' | 'md' | 'lg'
  name?: string
}

const sizeClasses: Record<string, string> = {
  sm: 'w-8 h-8',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
}

export const Avatar = React.forwardRef<HTMLImageElement, AvatarProps>(
  ({ className, size = 'md', alt, ...props }, ref) => (
    <img
      ref={ref}
      alt={alt || 'Avatar'}
      className={cn('rounded-full object-cover', sizeClasses[size], className)}
      {...props}
    />
  ),
)

Avatar.displayName = 'Avatar'
