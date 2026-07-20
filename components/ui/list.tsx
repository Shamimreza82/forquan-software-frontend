import * as React from 'react'
import { cn } from './utils'

export interface ListProps extends React.HTMLAttributes<HTMLUListElement> {
  styleType?: 'disc' | 'decimal' | 'none'
}

export const List = React.forwardRef<HTMLUListElement, ListProps>(
  ({ className, styleType = 'none', ...props }, ref) => (
    <ul
      ref={ref}
      className={cn(
        styleType === 'none' ? 'list-none' : styleType === 'disc' ? 'list-disc' : 'list-decimal',
        className,
      )}
      {...props}
    />
  ),
)

List.displayName = 'List'

export interface ListItemProps extends React.HTMLAttributes<HTMLLIElement> {}

export const ListItem = React.forwardRef<HTMLLIElement, ListItemProps>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn(className)} {...props} />
  ),
)

ListItem.displayName = 'ListItem'
