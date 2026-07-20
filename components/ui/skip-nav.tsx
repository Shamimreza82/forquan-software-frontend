import * as React from 'react'

export const SkipNavLink: React.FC = () => (
  <a
    href="#skip-nav"
    className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-primary-500 focus:font-medium focus:rounded-lg focus:shadow-lg"
  >
    Skip to content
  </a>
)

export const SkipNavContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = (props) => (
  <div id="skip-nav" {...props} />
)
