'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import * as React from 'react'
import { AiOutlineMenu } from 'react-icons/ai'

import { Logo } from '#components/layout/logo'
import { useDisclosure, useUpdateEffect, useBreakpointValue } from '#components/ui'
import useRouteChanged from 'hooks/use-route-changed'
import siteConfig from '#data/config'

interface NavLinkProps {
  label: string
  href?: string
  isActive?: boolean
  children: React.ReactNode
}

function NavLink({ href, children, isActive, ...rest }: NavLinkProps) {
  const pathname = usePathname()

  const [, group] = href?.split('/') || []
  isActive = isActive ?? pathname?.includes(group)

  return (
    <Link
      href={href || '#'}
      className={`inline-flex flex-1 min-h-[40px] px-8 py-3 transition-all duration-200 font-medium border-b border-b-1 ${
        isActive
          ? 'font-semibold border-orange-400 text-white'
          : 'font-medium border-transparent'
      }`}
      style={isActive ? { backgroundColor: '#f66135' } : { backgroundColor: 'transparent' }}
      onMouseEnter={(e) => {
        if (!isActive) e.currentTarget.style.backgroundColor = '#f3f4f6'
      }}
      onMouseLeave={(e) => {
        if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'
      }}
      {...rest}
    >
      {children}
    </Link>
  )
}

const MotionDiv = motion.div as React.FC<any>

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const drawerVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { type: 'spring', damping: 25, stiffness: 250 },
  },
  exit: {
    x: '100%',
    transition: { type: 'spring', damping: 25, stiffness: 250 },
  },
}

interface MobileNavContentProps {
  isOpen?: boolean
  onClose?: () => void
}

export function MobileNavContent(props: MobileNavContentProps) {
  const { isOpen, onClose = () => {} } = props
  const closeBtnRef = React.useRef<HTMLButtonElement>(null)

  useRouteChanged(onClose)

  const showOnBreakpoint = useBreakpointValue({ base: true, sm: true, md: true, lg: false, xl: false, '2xl': false })

  React.useEffect(() => {
    if (showOnBreakpoint == false) {
      onClose()
    }
  }, [showOnBreakpoint, onClose])

  useUpdateEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        closeBtnRef.current?.focus()
      })
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <MotionDiv
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.6)',
              zIndex: 1500,
            }}
            onClick={onClose}
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          />
          <MotionDiv
            style={{
              position: 'fixed',
              right: 0,
              top: 0,
              width: '100%',
              maxWidth: '320px',
              height: '100vh',
              backgroundColor: '#ffffff',
              zIndex: 1500,
              overflow: 'auto',
              paddingBottom: '2rem',
            }}
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="flex justify-between items-center px-8 pt-4 pb-4">
              <Logo />
              <button
                ref={closeBtnRef}
                onClick={onClose}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="flex flex-col items-stretch gap-0">
              {siteConfig.header.links.map(
                (link: { label: string; href: string }, i: number) => (
                  <NavLink href={link.href} key={i} label={link.label}>
                    {link.label}
                  </NavLink>
                ),
              )}
            </div>
            </MotionDiv>
          </>
        )}
    </AnimatePresence>
  )
}

export const MobileNavButton = React.forwardRef(
  (props: React.ButtonHTMLAttributes<HTMLButtonElement> & { 'aria-label'?: string }, ref: React.Ref<HTMLButtonElement>) => {
    return (
      <button
        ref={ref}
        className="flex md:hidden p-2 text-gray-800 hover:bg-gray-100 rounded-lg transition-colors text-xl"
        {...props}
      >
        <AiOutlineMenu />
      </button>
    )
  },
)

MobileNavButton.displayName = 'MobileNavButton'
