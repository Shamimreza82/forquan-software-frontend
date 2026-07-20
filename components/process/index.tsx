'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { FiPhone, FiEdit3, FiBarChart2 } from 'react-icons/fi'

const MotionDiv = motion.div as React.FC<any>

const steps = [
  {
    step: '01',
    title: 'Discovery Call',
    description:
      'Tell us about your project. We discuss requirements, goals, timeline, and budget to understand how we can help.',
    icon: FiPhone,
  },
  {
    step: '02',
    title: 'Solution & Team Design',
    description:
      'We align on specifications, choose the right engagement model, and assemble the perfect team for your needs.',
    icon: FiEdit3,
  },
  {
    step: '03',
    title: 'Build & Track Progress',
    description:
      'We get to work immediately. Regular updates, milestone tracking, and continuous adaptation to your feedback.',
    icon: FiBarChart2,
  },
]

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export const ProcessSection = () => {
  return (
    <div className="py-24 relative overflow-hidden bg-gray-50">
      <div className="mx-auto w-full max-w-container-xl relative z-10 px-4">
        <MotionDiv
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-primary-500 mb-4 block tracking-wider uppercase">
            Our Process
          </span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            Simple, Seamless, Streamlined
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            We ensure open communication throughout to keep you informed and at
            ease at every step.
          </p>
        </MotionDiv>

        <MotionDiv
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
            {steps.map((step, i) => (
              <MotionDiv
                key={step.step}
                variants={itemVariants}
                className="flex-1 max-w-[360px]"
              >
                <div
                  className="flex flex-col items-start gap-5 p-8 bg-white rounded-2xl shadow-md border border-gray-100 h-full relative hover:shadow-lg hover:border-primary-200 hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-xs font-bold text-primary-500 tracking-widest uppercase">
                    Step {step.step}
                  </span>
                  {React.createElement(step.icon, { className: 'w-8 h-8 text-primary-500' })}
                  <h3 className="font-heading font-bold text-lg">{step.title}</h3>
                  <p className="text-gray-500 text-base leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </MotionDiv>
            ))}
          </div>
        </MotionDiv>
      </div>
    </div>
  )
}
