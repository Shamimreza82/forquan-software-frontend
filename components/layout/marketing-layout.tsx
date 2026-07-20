'use client'

import { ReactNode } from 'react'

import { Footer } from './footer'
import { Header } from './header'
import { WhatsAppButton } from '../ui/whatsapp-button'

interface LayoutProps {
  children: ReactNode
  headerProps?: React.HTMLAttributes<HTMLElement>
}

export const MarketingLayout: React.FC<LayoutProps> = (props) => {
  const { children, headerProps } = props
  return (
    <div>
      <a
        href="#skip-nav"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-primary-500 focus:font-medium focus:rounded-lg focus:shadow-lg"
      >
        Skip to content
      </a>
      <Header {...headerProps} />
      <main id="skip-nav">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
