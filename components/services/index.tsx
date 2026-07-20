'use client'

import { motion } from 'framer-motion'
import {
  FiBox,
  FiCode,
  FiGrid,
  FiLock,
  FiSearch,
  FiSliders,
  FiSmartphone,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from 'react-icons/fi'

import { Features } from '#components/features'
import { FinalCTA } from '#components/final-cta'
import { BackgroundGradient } from '#components/gradients/background-gradient'

const servicesFeatures = [
  {
    title: 'Custom SaaS Development',
    icon: FiCode,
    description:
      'We design and build scalable SaaS platforms tailored to your business model and growth goals.',
  },
  {
    title: 'Web App Development',
    icon: FiBox,
    description:
      'Full-stack web applications using modern frameworks and best practices for performance and reliability.',
  },
  {
    title: 'Mobile App Development',
    icon: FiSmartphone,
    description:
      'Cross-platform mobile apps that deliver native-quality experiences on iOS and Android.',
  },
  {
    title: 'MVP & Startup Launch',
    icon: FiZap,
    description:
      'Launch fast with a production-ready MVP designed to validate your idea and attract early users.',
  },
  {
    title: 'SaaS UI/UX Design',
    icon: FiGrid,
    description:
      'Modern, intuitive interfaces designed to maximize user engagement and satisfaction.',
  },
  {
    title: 'Cloud & Scalability',
    icon: FiTrendingUp,
    description:
      'Cloud-native architectures that scale seamlessly as your user base grows.',
  },
  {
    title: 'API & System Integration',
    icon: FiSliders,
    description:
      'Connect third-party services, payment gateways, CRMs, and enterprise tools.',
  },
  {
    title: 'Security & Data Protection',
    icon: FiLock,
    description:
      'Implement best-in-class security practices to protect your data and ensure compliance.',
  },
  {
    title: 'Performance Optimization',
    icon: FiSearch,
    description:
      'Speed up your application and improve reliability for a better user experience.',
  },
  {
    title: 'Ongoing Support & Scaling',
    icon: FiUsers,
    description:
      'Continuous improvements, monitoring, and scaling support as your product grows.',
  },
]

const Services: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <Features
        id="services"
        title={
          <h2 className="font-heading font-bold leading-short text-2xl lg:text-4xl text-left">
            What We Deliver<br /> End-to-End SaaS Solutions
          </h2>
        }
        description={
          <>
            From concept to launch and beyond — we provide the full spectrum of
            services you need to build a successful SaaS product.
          </>
        }
        align="left"
        columns={[1, 2, 3]}
        iconSize={4}
        features={servicesFeatures}
      />
      <FinalCTA />
    </div>
  )
}

const HeroSection: React.FC = () => {
  return (
    <div className="relative overflow-hidden min-h-[50vh]">
      <BackgroundGradient />
      <div className="mx-auto w-full max-w-container-xl pt-36 lg:pt-48 pb-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col items-center gap-6 text-center">
            <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">
              Our Service
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Services
