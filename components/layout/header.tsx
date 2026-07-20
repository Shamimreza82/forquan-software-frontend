'use client'

import { useScroll } from 'framer-motion'
import * as React from 'react'

import { Logo } from './logo'
import Navigation from './navigation'

export const Header = (props: React.HTMLAttributes<HTMLElement>) => {
  const ref = React.useRef<HTMLHeadingElement>(null)
  const [y, setY] = React.useState(0)
  const { height = 0 } = ref.current?.getBoundingClientRect() ?? {}

  const { scrollY } = useScroll()
  React.useEffect(() => {
    return scrollY.on('change', () => setY(scrollY.get()))
  }, [scrollY])

  const isScrolled = y > height

  return (
    <header
      ref={ref}
      className={`fixed top-0 w-full backdrop-blur-[5px] z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 shadow-md border-b border-gray-200'
          : 'bg-transparent border-b border-transparent'
      }`}
      {...props}
    >
      <div className="mx-auto w-full max-w-container-2xl px-8 py-4">
        <div className="flex w-full items-center justify-between">
          <Logo
            onClick={(e) => {
              if (window.location.pathname === '/') {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
          />
          <Navigation />
        </div>
      </div>
    </header>
  )
}
