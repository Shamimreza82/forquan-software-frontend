'use client'

import { motion } from 'framer-motion'

import { ButtonLink } from '#components/button-link/button-link'

const MotionDiv = motion.div as React.FC<any>

export const FinalCTA = () => {
  return (
    <div className="py-24 bg-[#111111] text-white relative overflow-hidden">
      <div
        className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px]"
        style={{
          background: 'radial-gradient(circle, rgba(246,97,53,0.15) 0%, transparent 70%)',
          filter: 'blur(100px)',
          zIndex: 0,
        }}
      />
      <div className="mx-auto w-full max-w-container-md text-center relative z-10 px-4">
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-primary-300 mb-4 block tracking-wider uppercase">
            What Are You Waiting For?
          </span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 leading-tight">
            Take Your SaaS From An Idea
            <br />
            Into A Revenue-Generating Product.
          </h2>
          <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
            Your website should not slow you down. We turn underperforming sites
            into powerful growth engines that attract leads, close deals, and
            elevate your brand.
          </p>
          <div className="flex items-center justify-center gap-4">
            <ButtonLink
              colorScheme="primary"
              size="lg"
              href="tel:01719317307"
              rel="noopener noreferrer"
            >
              Call Us: 01719317307
            </ButtonLink>
            <ButtonLink
              size="lg"
              variant="outline"
              href="https://cal.com/yourusername"
              rel="noopener noreferrer"
              className="border-white text-white hover:bg-white/20"
            >
              Book a Consultation
            </ButtonLink>
          </div>
        </MotionDiv>
      </div>
    </div>
  )
}
