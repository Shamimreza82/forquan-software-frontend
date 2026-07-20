import * as React from 'react'
import Link from 'next/link'

export interface NavLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> {
  isActive?: boolean
  href?: string
  id?: string
}

export const NavLink = React.forwardRef<HTMLAnchorElement, NavLinkProps>((props, ref) => {
  const { href, type, isActive, children, className, ...rest } = props

  return (
    <Link
      href={href || '#'}
      ref={ref}
      className={`inline-flex items-center font-medium leading-8 transition-colors duration-200 hover:text-primary-500 border-b-2 ${
        isActive
          ? 'text-primary-500 border-primary-500'
          : 'text-gray-700 border-transparent'
      } ${className || ''}`}
      {...rest}
    >
      {children}
    </Link>
  )
})

NavLink.displayName = 'NavLink'
