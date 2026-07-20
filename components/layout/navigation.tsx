'use client'

import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import * as React from 'react'

import { MobileNavButton, MobileNavContent } from '#components/mobile-nav'
import { NavLink } from '#components/nav-link'
import { useDisclosure, useUpdateEffect } from '#components/ui'
import siteConfig from '#data/config'

const MotionDiv = motion.div as React.FC<any>

const navVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 + i * 0.08,
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
}

const Navigation: React.FC = () => {
  const pathname = usePathname()
  const mobileNav = useDisclosure()
  const mobileNavBtnRef = React.useRef<HTMLButtonElement>(null)

  useUpdateEffect(() => {
    mobileNavBtnRef.current?.focus()
  }, [mobileNav.isOpen])

  return (
    <div className="flex items-center gap-8 flex-shrink-0">
      {siteConfig.header.links.map((link: { label: string; href: string }, i) => (
        <div key={i} className="hidden lg:block">
          <MotionDiv
            custom={i}
            initial="hidden"
            animate="visible"
            variants={navVariants}
          >
            <NavLink href={link.href} isActive={pathname === link.href}>
              {link.label}
            </NavLink>
          </MotionDiv>
        </div>
      ))}

      <div className="hidden lg:inline-flex">
        <MotionDiv
          custom={siteConfig.header.links.length}
          initial="hidden"
          animate="visible"
          variants={navVariants}
        >
          <a
            href="tel:01719317307"
            className="inline-flex items-center justify-center px-3 py-1.5 text-sm font-medium rounded-lg bg-primary-500 text-white hover:bg-primary-600 transition-colors"
          >
            Call Us
          </a>
        </MotionDiv>
      </div>

      <MobileNavButton
        ref={mobileNavBtnRef}
        aria-label="Open Menu"
        onClick={mobileNav.onOpen}
      />

      <MobileNavContent isOpen={mobileNav.isOpen} onClose={mobileNav.onClose} />
    </div>
  )
}

export default Navigation
