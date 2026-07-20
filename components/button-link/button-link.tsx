import * as React from 'react'
import NextLink from 'next/link'

export type ButtonLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  variant?: 'solid' | 'outline' | 'ghost' | 'link'
  colorScheme?: 'primary' | 'secondary' | 'accent' | 'white'
  size?: 'sm' | 'md' | 'lg'
  isDisabled?: boolean
  rel?: string
}

const variantClasses: Record<string, Record<string, string>> = {
  primary: {
    solid: 'bg-primary-500 text-white hover:bg-primary-600',
    outline: 'border border-primary-500 text-primary-500 hover:bg-primary-50',
    ghost: 'text-primary-500 hover:bg-primary-50',
    link: 'text-primary-500 underline',
  },
  white: {
    solid: 'bg-white text-black hover:bg-gray-100',
    outline: 'border border-white text-white hover:bg-white/10',
    ghost: 'text-white hover:bg-white/10',
    link: 'text-white underline',
  },
}

const sizeClasses: Record<string, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-7 py-3 text-lg',
}

export const ButtonLink: React.FC<ButtonLinkProps> = ({
  href,
  children,
  variant = 'solid',
  colorScheme = 'primary',
  size = 'md',
  className,
  ...props
}) => {
  const v = variantClasses[colorScheme]?.[variant] || variantClasses.primary.solid
  const s = sizeClasses[size] || sizeClasses.md

  return (
    <NextLink
      href={href}
      className={`inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${v} ${s} ${className || ''}`}
      {...props}
    >
      {children}
    </NextLink>
  )
}
