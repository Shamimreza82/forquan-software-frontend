'use client'

import { motion } from 'framer-motion'
import { FiArrowUp } from 'react-icons/fi'

const MotionDiv = motion.div as React.FC<any>

const stats = [
  {
    value: '+83%',
    label: 'Organic Traffic',
  },
  {
    value: '+94%',
    label: 'More Conversion',
  },
  {
    value: '+91%',
    label: 'Qualified Leads',
  },
]

export const Stats = () => {
  return (
    <div className="py-24 bg-white">
      <div className="mx-auto w-full max-w-container-xl px-4">
        <MotionDiv
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-primary-500 mb-4 block tracking-wider uppercase">
            Our Results
          </span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
            After A Website Redesign,<br /> Our Clients Typically Experience...
          </h2>
        </MotionDiv>

        <div className="flex flex-col md:flex-row justify-center items-center gap-16">
          {stats.map((stat, index) => (
            <MotionDiv
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="flex-1 max-w-[280px]"
            >
              <div className="text-center">
                <div className="flex items-center justify-center">
                  <FiArrowUp className="w-6 h-6 text-primary-500 mr-2" />
                  <span className="text-5xl font-bold text-primary-500 leading-none">
                    {stat.value}
                  </span>
                </div>
                <span className="text-lg text-gray-500 block mt-2">
                  {stat.label}
                </span>
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </div>
  )
}
