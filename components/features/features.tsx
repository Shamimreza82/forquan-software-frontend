'use client'

import { motion } from 'framer-motion'
import * as React from 'react'

import { Section, SectionTitle, SectionTitleProps } from '#components/section'

const MotionBox = motion.div as React.FC<any>

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export interface FeaturesProps
  extends Omit<SectionTitleProps, 'title' | 'variant'> {
  id?: string
  title?: React.ReactNode
  description?: React.ReactNode
  features: Array<FeatureProps>
  columns?: number | number[]
  spacing?: string | number
  aside?: React.ReactNode
  iconSize?: number
  innerWidth?: string
}

export interface FeatureProps {
  title?: React.ReactNode
  description?: React.ReactNode
  icon?: any
  iconSize?: number
}

export const Feature: React.FC<FeatureProps> = (props) => {
  const { title, description, icon } = props

  return (
    <MotionBox variants={cardVariants}>
      <div className="p-8 bg-white rounded-2xl border border-gray-100 h-full relative overflow-hidden transition-all duration-300 hover:border-primary-200 hover:shadow-xl hover:-translate-y-1.5 cursor-default">
        <div className="absolute top-[-60px] right-[-60px] w-[120px] h-[120px] rounded-full bg-primary-50 opacity-50 pointer-events-none" />
        <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center mb-5 relative">
          {icon && React.createElement(icon, { className: 'w-6 h-6 text-primary-500' })}
        </div>
        <h3 className="font-heading font-bold text-xl mb-3 relative">
          {title}
        </h3>
        <p className="text-gray-500 text-base leading-relaxed relative">
          {description}
        </p>
      </div>
    </MotionBox>
  )
}

export const Features: React.FC<FeaturesProps> = (props) => {
  const {
    title,
    description,
    features,
    columns = [1, 2, 3],
    spacing = 8,
    align: alignProp = 'center',
    iconSize = 6,
    aside,
    ...rest
  } = props

  const align = !!aside ? 'left' : alignProp
  const gridCols = Array.isArray(columns)
    ? `grid-cols-${columns[0] || 1} md:grid-cols-${columns[1] || 2} lg:grid-cols-${columns[2] || 3}`
    : `grid-cols-${columns}`

  return (
    <Section {...rest} variant="alternate">
      <div className="flex flex-row h-full items-start">
        <div className="flex-1 flex flex-col gap-4 md:gap-8 items-stretch">
          {(title || description) && (
            <SectionTitle
              title={title}
              description={description}
              align={align}
            />
          )}
          <MotionBox
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' as any }}
          >
            <div className={`grid gap-8 ${gridCols}`}>
              {features.map((feature, i) => (
                <Feature key={i} iconSize={iconSize} {...feature} />
              ))}
            </div>
          </MotionBox>
        </div>
        {aside && (
          <div className="flex-1 p-8">
            {aside}
          </div>
        )}
      </div>
    </Section>
  )
}

export default Features
