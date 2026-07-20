import * as React from 'react'
import NextLink from 'next/link'
import { cn } from './utils'

export interface LinkProps extends React.ComponentPropsWithoutRef<typeof NextLink> {
  isExternal?: boolean
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, href, isExternal, children, target, rel, ...props }, ref) => (
    <NextLink
      ref={ref}
      href={href}
      target={isExternal ? '_blank' : target}
      rel={isExternal ? 'noopener noreferrer' : rel}
      className={cn('text-gray-400 hover:text-primary-400 transition-colors duration-200', className)}
      {...props}
    >
      {children}
    </NextLink>
  ),
)

Link.displayName = 'Link'
