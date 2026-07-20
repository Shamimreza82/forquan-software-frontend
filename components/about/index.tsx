'use client'

import { motion } from 'framer-motion'
import { FiTarget, FiEye, FiHeart } from 'react-icons/fi'

import { Section, SectionTitle } from '#components/section'
import { Stats } from '#components/stats'
import { WhyChooseUs } from '#components/why-choose-us'
import { Feature } from '#components/features'

const MotionDiv = motion.div as React.FC<any>

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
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

const values = [
  {
    icon: FiTarget,
    title: 'Our Mission',
    description:
      'Empower startups and enterprises to build scalable, high-performance SaaS products that drive real business growth.',
  },
  {
    icon: FiEye,
    title: 'Our Vision',
    description:
      'Be the most trusted partner for SaaS innovation, helping businesses turn bold ideas into market-leading platforms.',
  },
  {
    icon: FiHeart,
    title: 'Our Values',
    description:
      'Excellence, transparency, and partnership. We treat every project as our own and deliver beyond expectations.',
  },
]

const About: React.FC = () => {
  return (
    <div>
      <MissionSection />
      <Stats />
      <WhyChooseUs />
    </div>
  )
}

const MissionSection: React.FC = () => {
  return (
    <Section variant="alternate">
      <SectionTitle
        title="What Drives Us"
        description="Our mission, vision, and values guide everything we build."
      />
      <MotionDiv
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' as any }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((item, i) => (
            <MotionDiv key={i} variants={cardVariants}>
              <Feature icon={item.icon} title={item.title} description={item.description} />
            </MotionDiv>
          ))}
        </div>
      </MotionDiv>
    </Section>
  )
}

export default About
