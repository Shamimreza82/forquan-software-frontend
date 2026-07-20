import * as React from 'react'

export interface VisuallyHiddenProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
}

export const VisuallyHidden: React.FC<VisuallyHiddenProps> = ({ children, ...props }) => (
  <span className="sr-only" {...props}>
    {children}
  </span>
)
