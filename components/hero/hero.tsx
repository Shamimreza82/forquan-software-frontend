'use client'

import { motion, useInView } from 'framer-motion'
import * as React from 'react'

const MotionBox = motion.div as React.FC<any>
const MotionText = motion.div as React.FC<any>

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
}

const badgeVariants = {
  hidden: { opacity: 0, y: -10, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

interface HeroProps {
  title: string | React.ReactNode
  description?: string | React.ReactNode
  badge?: React.ReactNode
  className?: string
  style?: React.CSSProperties
  id?: string
  children?: React.ReactNode
}

export const Hero = ({ title, description, children, badge, className, ...rest }: HeroProps) => {
  const ref = React.useRef<HTMLDivElement>(null)
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-100px' })

  return (
      <div ref={ref} className={`flex items-center relative ${className || ''}`} {...rest}>
      <div className="w-full">
        <MotionBox
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <div className="flex flex-col gap-4 md:gap-8 items-start max-w-[640px]">
          {badge && (
            <MotionBox variants={badgeVariants}>
              {badge}
            </MotionBox>
          )}

          <MotionBox variants={itemVariants}>
            <h1 className="w-full font-heading text-left leading-[1.1] text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight">
              {title}
            </h1>
          </MotionBox>

          {description && (
            <MotionBox variants={itemVariants}>
              <div className="w-full text-left text-gray-500 text-base lg:text-lg xl:text-xl leading-relaxed max-w-[560px]">
                {description}
              </div>
            </MotionBox>
          )}

          {children && (
            <MotionBox variants={itemVariants}>
              <div className="pt-2">
                {children}
              </div>
            </MotionBox>
          )}
          </div>
        </MotionBox>
      </div>
    </div>
  )
}

export const HeroHighlight = ({ children, ...rest }: { children?: React.ReactNode; [key: string]: any }) => {
  return (
    <span
      className="font-extrabold bg-gradient-to-r from-primary-500 to-orange-300 bg-clip-text text-transparent"
      {...rest}
    >
      {children}
    </span>
  )
}

export const HeroBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <span
      className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-50 text-primary-600 text-sm font-semibold rounded-full border border-orange-200"
    >
      {children}
    </span>
  )
}
