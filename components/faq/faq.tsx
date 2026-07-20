'use client'

import { motion } from 'framer-motion'
import * as React from 'react'
import { FiChevronDown } from 'react-icons/fi'

import { Section, SectionProps, SectionTitle } from '#components/section'

const MotionDiv = motion.div as React.FC<any>

interface FaqProps extends Omit<SectionProps, 'title' | 'children'> {
  title?: React.ReactNode
  description?: React.ReactNode
  items: { q: React.ReactNode; a: React.ReactNode }[]
}

export const Faq: React.FC<FaqProps> = (props) => {
  const {
    title = 'Frequently asked questions',
    description,
    items = [],
  } = props
  return (
    <Section id="faq">
      <SectionTitle title={title} description={description} />

      <div className="mx-auto max-w-3xl">
        {items?.map(({ q, a }, i) => {
          return <FaqItem key={i} question={q} answer={a} defaultOpen={i === 0} />
        })}
      </div>
    </Section>
  )
}

export interface FaqItemProps {
  question: React.ReactNode
  answer: React.ReactNode
  defaultOpen?: boolean
}

const FaqItem: React.FC<FaqItemProps> = ({ question, answer, defaultOpen }) => {
  const [isOpen, setIsOpen] = React.useState(defaultOpen ?? false)

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-primary-500"
      >
        <span className="font-semibold pr-4">{question}</span>
        <MotionDiv
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 text-gray-400"
        >
          <FiChevronDown size={20} />
        </MotionDiv>
      </button>
      <MotionDiv
        initial={false}
        animate={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <div className="pb-5 text-gray-500 leading-relaxed">
          {answer}
        </div>
      </MotionDiv>
    </div>
  )
}
