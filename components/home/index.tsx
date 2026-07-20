'use client'

import { motion } from 'framer-motion'
import type { NextPage } from 'next'

const MotionDiv = motion.div as React.FC<any>

import { FiBox, FiCode, FiGrid, FiLock, FiSearch, FiSliders, FiTrendingUp, FiUsers, FiZap } from 'react-icons/fi'
import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import * as React from 'react'

import { ButtonLink } from '#components/button-link/button-link'
import { ClientLogos } from '#components/client-logos'
import { Faq } from '#components/faq'
import { Features } from '#components/features'
import { FinalCTA } from '#components/final-cta'
import { BackgroundGradient } from '#components/gradients/background-gradient'
import { Hero, HeroHighlight, HeroBadge } from '#components/hero'
import {
  Highlights,
  HighlightsItem,
  HighlightsTestimonialItem,
} from '#components/highlights'
import { ProcessSection } from '#components/process'
import { Stats } from '#components/stats'
import { Section, SectionTitle } from '#components/section'
import { Testimonial } from '#components/testimonials'
import { Em } from '#components/typography'
import { WhyChooseUs } from '#components/why-choose-us'
import faq from '#data/faq'
import testimonials from '#data/testimonials'

const Home: NextPage = () => {
  return (
    <div>
      <HeroSection />
      <ClientLogos />
      <FeaturesSection />
      <ServicesHighlightSection />
      <TestimonialsSection />
      <StatsSection />
      <WhyChooseUs />
      <ProcessSection />
      <FaqSection />
      <FinalCTA />
    </div>
  )
}

const HeroSection: React.FC = () => {
  return (
    <div className="relative overflow-hidden min-h-screen">
      <BackgroundGradient />
      <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] rounded-full bg-primary-500 opacity-5 pointer-events-none" style={{ filter: 'blur(120px)' }} />
      <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-orange-300 opacity-5 pointer-events-none" style={{ filter: 'blur(100px)' }} />
      <div className="mx-auto w-full max-w-container-xl pt-40 lg:pt-60 pb-40 px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <Hero
            id="home"
            className="justify-start px-0"
            badge={
              <HeroBadge>
                Trusted by startups & enterprises
              </HeroBadge>
            }
            title={
              <>
                Forquan Software is
                <br />
                <HeroHighlight>Building & Scaling</HeroHighlight>
                <br />
                SaaS
              </>
            }
            description={
              <>
                We help startups and enterprises{' '}
                <Em>design, develop, and scale</Em> SaaS products with modern
                web and mobile technologies and best practices.
              </>
            }
          >
            <div className="flex items-center gap-4 mt-5">
              <ButtonLink
                colorScheme="primary"
                size="lg"
                href="tel:01719317307"
                rel="noopener noreferrer"
              >
                Call: 01719317307
              </ButtonLink>
              <ButtonLink size="lg" href="/portfolio" variant="outline">
                Our Works
              </ButtonLink>
            </div>
          </Hero>

          <div
            className="flex-1 relative overflow-hidden rounded-2xl shadow-2xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              viewport={{ once: true }}
            >
              <div className="absolute top-[-20px] right-[-20px] w-[200px] h-[200px] rounded-full border-2 border-primary-200 opacity-30 pointer-events-none" />
              <div className="absolute bottom-[-30px] left-[-30px] w-[150px] h-[150px] rounded-full border-2 border-dashed border-orange-300 opacity-20 pointer-events-none" />
              <video
                src="/static/videos/company-demo.mp4"
                loop
                playsInline
                controls
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  borderRadius: '16px',
                  position: 'relative',
                  zIndex: 1,
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

const ServicesHighlightSection = () => {
  return (
    <Highlights>
      <HighlightsItem colSpan={[1, 1, 2]} title="What We Do">
        <div className="flex flex-col items-start gap-6">
          <p className="text-gray-500 text-xl">
            At <Em>Forquan Software</Em>, we help startups and enterprises build
            modern SaaS products from the ground up. Our services include:
          </p>
          <div className="flex flex-wrap gap-4 mt-2">
            {[
              'Web App Development',
              'Mobile App Development',
              'UI/UX Design',
              'SaaS Scaling & Optimization',
            ].map((service) => (
              <span key={service} className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full border border-orange-200 bg-orange-50 text-orange-700">
                {service}
              </span>
            ))}
          </div>
        </div>
      </HighlightsItem>

      <HighlightsItem title="Why Choose Us">
        <p className="text-gray-500 text-lg">
          We combine expertise, modern technologies, and best practices to
          deliver products that are scalable, reliable, and beautiful. With
          Forquan Software, you save time, reduce risks, and accelerate your
          product&apos;s launch.
        </p>
      </HighlightsItem>

      <HighlightsTestimonialItem
        name="Sarah Thompson"
        description="CTO, Tech Innovators Inc."
        avatar="/static/images/avatar.jpg"
        gradient={['#f66135', '#fbb39e']}
      >
        &ldquo;Working with Forquan Software transformed our ideas into a polished
        SaaS product in record time. Their team&apos;s expertise in both web and
        mobile technologies allowed us to focus on our business while they
        handled the heavy lifting.&rdquo;
      </HighlightsTestimonialItem>

      <HighlightsItem
        colSpan={[1, 1, 2]}
        title="How We Make Your Product Stand Out"
      >
        <p className="text-gray-500 text-lg">
          We take care of the foundation so you can focus on building features
          that make your SaaS product unique.
        </p>
        <div className="flex flex-wrap gap-4 mt-6">
          {[
            'Custom Web Apps',
            'Cross-Platform Mobile Apps',
            'Scalable Architecture',
            'API Integration',
            'Responsive Design',
            'Cloud Deployment',
            'Performance Optimization',
            'Security & Compliance',
            'Analytics & Reporting',
            'User Onboarding',
            'Theming & Branding',
          ].map((item) => (
            <span key={item} className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full border border-orange-200 bg-orange-50 text-orange-700">
              {item}
            </span>
          ))}
        </div>
      </HighlightsItem>
    </Highlights>
  )
}

const FeaturesSection = () => {
  return (
    <Features
      id="services"
      title={
        <span className="font-heading font-bold leading-short text-2xl lg:text-4xl text-left">
          Full-Stack SaaS Development<br /> Built for Growth
        </span>
      }
      description={
        <>
          Forquan Software helps startups and enterprises design, build, and
          scale powerful SaaS products.
          <br />
          From idea to launch — and beyond.
        </>
      }
      align="left"
      columns={[1, 2, 3]}
      iconSize={4}
      features={[
        {
          title: 'Custom SaaS Development',
          icon: FiCode,
          description:
            'We design and build scalable SaaS platforms tailored to your business model.',
        },
        {
          title: 'MVP & Startup Launch',
          icon: FiZap,
          description:
            'Launch fast with a production-ready MVP designed to validate and grow your idea.',
        },
        {
          title: 'Cloud & Scalability',
          icon: FiTrendingUp,
          description:
            'We build cloud-native architectures that scale seamlessly as your users grow.',
        },
        {
          title: 'SaaS UI/UX Design',
          icon: FiGrid,
          description:
            'Modern, intuitive interfaces designed to maximize engagement and usability.',
        },
        {
          title: 'API & System Integration',
          icon: FiSliders,
          description:
            'Connect third-party services, payment systems, CRMs, and enterprise tools.',
        },
        {
          title: 'Security & Data Protection',
          icon: FiLock,
          description:
            'We implement best practices to protect your data and ensure compliance.',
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
        {
          title: 'Multi-Tenant SaaS Systems',
          icon: FiBox,
          description:
            'Robust multi-tenant architecture for subscription-based SaaS platforms.',
        },
      ]}
    />
  )
}

const StatsSection = () => {
  return <Stats />
}

const TestimonialsSection = () => {
  return (
    <Section innerWidth="container.xl">
      <SectionTitle title={testimonials.title} />
      <div className="mt-12">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {testimonials.items.map((t, i) => (
            <SwiperSlide key={i} className="h-auto">
              <Testimonial {...t} className="h-full" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </Section>
  )
}

const FaqSection = () => {
  return <Faq {...faq} />
}

export default Home
