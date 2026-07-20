import Link from 'next/link'
import * as React from 'react'

import siteConfig from '#data/config'

export interface LogoProps {
  href?: string
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
}

export const Logo = ({ href = '/', onClick }: LogoProps) => {
  const logoSite = siteConfig.logo as React.ElementType

  return (
    <div className="flex h-8 flex-shrink-0 items-start">
      <Link href={href} className="flex p-1 rounded-sm" onClick={onClick}>
        {React.createElement(logoSite, { height: '36px' })}
        <span className="sr-only">{siteConfig.seo?.title}</span>
      </Link>
    </div>
  )
}
