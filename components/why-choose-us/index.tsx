'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { FiShield, FiTrendingUp, FiUsers, FiZap } from 'react-icons/fi'

const MotionDiv = motion.div as React.FC<any>

const items = [
  {
    title: 'Built for Scale',
    description:
      'Our SaaS architecture handles growth, high traffic, and global users.',
    icon: FiTrendingUp,
  },
  {
    title: 'Secure & Reliable',
    description:
      'Enterprise-grade security and performance optimization built-in.',
    icon: FiShield,
  },
  {
    title: 'Fast Development',
    description:
      'Modern workflows reduce time-to-market and speed up delivery.',
    icon: FiZap,
  },
  {
    title: 'Client-Centered',
    description:
      'We collaborate closely to deliver solutions aligned with your goals.',
    icon: FiUsers,
  },
]

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export const WhyChooseUs = () => {
  return (
    <div className="relative py-28 overflow-hidden bg-gray-50">
      <div
        className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[700px] h-[700px]"
        style={{
          background: 'radial-gradient(circle, rgba(246,97,53,0.25) 0%, transparent 70%)',
          filter: 'blur(120px)',
          zIndex: 0,
        }}
      />

      <div className="mx-auto w-full max-w-container-xl relative z-10 px-4">
        <MotionDiv
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            Why Choose Forquan Software
          </h2>
          <p className="text-lg text-gray-500">
            We build SaaS platforms designed for growth, reliability, and
            long-term success.
          </p>
        </MotionDiv>

        <MotionDiv
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {items.map((item, index) => (
              <MotionDiv
                key={index}
                variants={itemVariants}
                className="p-8 rounded-2xl bg-white shadow-lg hover:-translate-y-2.5 hover:scale-[1.03] transition-transform duration-300"
              >
                <div className="flex flex-col items-start gap-5">
                  {React.createElement(item.icon, { className: 'w-9 h-9 text-primary-500' })}
                  <h3 className="font-heading font-bold text-lg">{item.title}</h3>
                  <p className="text-gray-500">{item.description}</p>
                </div>
              </MotionDiv>
            ))}
          </div>
        </MotionDiv>
      </div>
    </div>
  )
}
