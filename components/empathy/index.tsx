'use client'

import { motion } from 'framer-motion'

const MotionDiv = motion.div as React.FC<any>

export const EmpathySection = () => {
  return (
    <div className="py-24 relative overflow-hidden bg-gray-50">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]"
        style={{
          background: 'radial-gradient(circle, rgba(246,97,53,0.15) 0%, transparent 70%)',
          filter: 'blur(120px)',
          zIndex: 0,
        }}
      />
      <div className="mx-auto w-full max-w-container-md relative z-10 px-4">
        <div className="text-center">
          <MotionDiv
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 } as any}
            viewport={{ once: true }}
          >
          <span className="text-lg font-semibold text-primary-500 mb-4 block tracking-wider uppercase">
            The Challenge
          </span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 leading-tight">
            Getting the nuances of messaging, design, and technology right is not
            easy.
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            To produce the right outcomes, you need a partner you can trust. An
            expert who can guide you to the right strategy, take charge of the
            process, and deliver a SaaS product that your customers will love.
          </p>
          </MotionDiv>
        </div>
      </div>
    </div>
  )
}
