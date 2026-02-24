'use client'

import {
  Box,
  ButtonGroup,
  Container,
  Heading,
  Stack,
  Tag,
  Text,
  VStack,
  Wrap,
} from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { Br } from '@saas-ui/react'
import type { NextPage } from 'next'
import {
  FiBox,
  FiCode,
  FiGrid,
  FiLock,
  FiSearch,
  FiSliders,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from 'react-icons/fi'

import * as React from 'react'

import { ButtonLink } from '#components/button-link/button-link'
import { Faq } from '#components/faq'
import { Features } from '#components/features'
import { BackgroundGradient } from '#components/gradients/background-gradient'
import { Hero } from '#components/hero'
import {
  Highlights,
  HighlightsItem,
  HighlightsTestimonialItem,
} from '#components/highlights'
import { Pricing } from '#components/pricing/pricing'
import { Testimonial, Testimonials } from '#components/testimonials'
import { Em } from '#components/typography'
import { WhyChooseUs } from '#components/why-choose-us'
import faq from '#data/faq'
import testimonials from '#data/testimonials'

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }`
const Home: NextPage = () => {
  return (
    <Box>
      <HeroSection />
      <FeaturesSection />
      <HighlightsSection />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
    </Box>
  )
}

const HeroSection: React.FC = () => {
  return (
    <Box position="relative" overflow="hidden">
      <BackgroundGradient height="100%" zIndex="-1" />
      <Container maxW="container.xl" pt={{ base: 40, lg: 60 }} pb="40">
        <Stack direction={{ base: 'column', lg: 'row' }} alignItems="center">
          <Hero
            id="home"
            justifyContent="flex-start"
            px="0"
            title={
              <Box animation={`${fadeInUp} 0.6s ease-out forwards`}>
                Forquan Software is
                <Br /> Building & Scaling SaaS
              </Box>
            }
            description={
              <Box
                animation={`${fadeInUp} 0.6s ease-out forwards`}
                sx={{
                  animationDelay: '0.4s',
                  animation: `${fadeInUp} 0.6s ease-out forwards`,
                  animationFillMode: 'forwards',
                }}
                fontWeight="medium"
                opacity={0}
              >
                We help startups and enterprises{' '}
                <Em>design, develop, and scale</Em> SaaS products with modern
                web and mobile technologies and best practices.
              </Box>
            }
          >
            <Box
              animation={`${fadeInUp} 0.6s ease-out forwards`}
              sx={{
                animationDelay: '0.8s',
                animation: `${fadeInUp} 0.6s ease-out forwards`,
                animationFillMode: 'forwards',
              }}
              opacity={0}
            >
              <ButtonGroup spacing={4} alignItems="center" marginTop={5}>
                <ButtonLink
                  colorScheme="primary"
                  size="lg"
                  href="https://cal.com/yourusername" // ✅ replace with your Cal.com booking link
                  // opens in a new tab
                  rel="noopener noreferrer"
                >
                  Schedule a Free Consultation
                </ButtonLink>
                <ButtonLink size="lg" href="/portfolio" variant="outline">
                  Our Works
                </ButtonLink>
              </ButtonGroup>
            </Box>
          </Hero>

          {/* Video Section */}
          <Box
            flex="1"
            position="relative"
            overflow="hidden"
            borderRadius="xl"
            boxShadow="lg"
            opacity={0}
            sx={{
              animation: `${fadeInUp} 0.6s ease-out forwards`,
              animationDelay: '0.1s',
              animationFillMode: 'forwards',
            }}
          >
            <video
              src="/static/videos/company-demo.mp4"
              loop
              playsInline
              controls
              style={{
                width: '100%',
                height: 'auto', // ✅ maintain aspect ratio
                display: 'block',
              }}
            />
          </Box>
        </Stack>
      </Container>
      <WhyChooseUs />
    </Box>
  )
}
const HighlightsSection = () => {
  return (
    <Highlights>
      {/* Core Services */}
      <HighlightsItem colSpan={[1, null, 2]} title="What We Do">
        <VStack alignItems="flex-start" spacing="6">
          <Text color="muted" fontSize="xl">
            At <Em>Forquan Software</Em>, we help startups and enterprises build
            modern SaaS products from the ground up. Our services include:
          </Text>
          <Wrap spacing="4" mt="2">
            {[
              'Web App Development',
              'Mobile App Development',
              'UI/UX Design',
              'SaaS Scaling & Optimization',
            ].map((service) => (
              <Tag key={service} colorScheme="orange" rounded="full" px="3">
                {service}
              </Tag>
            ))}
          </Wrap>
        </VStack>
      </HighlightsItem>

      {/* Why Choose Us */}
      <HighlightsItem title="Why Choose Us">
        <Text color="muted" fontSize="lg">
          We combine expertise, modern technologies, and best practices to
          deliver products that are scalable, reliable, and beautiful. With
          Forquan Software, you save time, reduce risks, and accelerate your
          product’s launch.
        </Text>
      </HighlightsItem>

      {/* Testimonial */}
      <HighlightsTestimonialItem
        name="Sarah Thompson"
        description="CTO, Tech Innovators Inc."
        avatar="/static/images/avatar.jpg"
        gradient={['blue.200', 'teal.500']}
      >
        “Working with Forquan Software transformed our ideas into a polished
        SaaS product in record time. Their team’s expertise in both web and
        mobile technologies allowed us to focus on our business while they
        handled the heavy lifting.”
      </HighlightsTestimonialItem>

      {/* Key Advantages */}
      <HighlightsItem
        colSpan={[1, null, 2]}
        title="How We Make Your Product Stand Out"
      >
        <Text color="muted" fontSize="lg">
          We take care of the foundation so you can focus on building features
          that make your SaaS product unique.
        </Text>
        <Wrap mt="6">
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
            <Tag
              key={item}
              variant="subtle"
              colorScheme="teal"
              rounded="full"
              px="3"
            >
              {item}
            </Tag>
          ))}
        </Wrap>
      </HighlightsItem>
    </Highlights>
  )
}
const FeaturesSection = () => {
  return (
    <Features
      id="services"
      title={
        <Heading
          lineHeight="short"
          fontSize={['2xl', null, '4xl']}
          textAlign="left"
          as="p"
        >
          SaaS Solutions
          <Br /> Built for Growth
        </Heading>
      }
      description={
        <>
          Forquan Software helps startups and enterprises design, build, and
          scale powerful SaaS products.
          <Br />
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
          variant: 'inline',
        },
        {
          title: 'MVP & Startup Launch',
          icon: FiZap,
          description:
            'Launch fast with a production-ready MVP designed to validate and grow your idea.',
          variant: 'inline',
        },
        {
          title: 'Cloud & Scalability',
          icon: FiTrendingUp,
          description:
            'We build cloud-native architectures that scale seamlessly as your users grow.',
          variant: 'inline',
        },
        {
          title: 'SaaS UI/UX Design',
          icon: FiGrid,
          description:
            'Modern, intuitive interfaces designed to maximize engagement and usability.',
          variant: 'inline',
        },
        {
          title: 'API & System Integration',
          icon: FiSliders,
          description:
            'Connect third-party services, payment systems, CRMs, and enterprise tools.',
          variant: 'inline',
        },
        {
          title: 'Security & Data Protection',
          icon: FiLock,
          description:
            'We implement best practices to protect your data and ensure compliance.',
          variant: 'inline',
        },
        {
          title: 'Performance Optimization',
          icon: FiSearch,
          description:
            'Speed up your application and improve reliability for a better user experience.',
          variant: 'inline',
        },
        {
          title: 'Ongoing Support & Scaling',
          icon: FiUsers,
          description:
            'Continuous improvements, monitoring, and scaling support as your product grows.',
          variant: 'inline',
        },
        {
          title: 'Multi-Tenant SaaS Systems',
          icon: FiBox,
          description:
            'Robust multi-tenant architecture for subscription-based SaaS platforms.',
          variant: 'inline',
        },
      ]}
    />
  )
}
const TestimonialsSection = () => {
  const columns = React.useMemo(() => {
    return testimonials.items.reduce<Array<typeof testimonials.items>>(
      (columns, t, i) => {
        columns[i % 3].push(t)
        return columns
      },
      [[], [], []],
    )
  }, [])
  return (
    <Testimonials
      title={testimonials.title}
      columns={[1, 2, 3]}
      innerWidth="container.xl"
    >
      <>
        {columns.map((column, i) => (
          <Stack key={i} spacing="8">
            {column.map((t, i) => (
              <Testimonial key={i} {...t} />
            ))}
          </Stack>
        ))}
      </>
    </Testimonials>
  )
}
const PricingSection = () => {
  const calUrl = 'https://cal.com/yourusername' // Replace with your actual Cal.com URL

  return (
    <Pricing
      title="Our Services"
      description="Choose a plan that fits your business needs. Start for free by booking a consultation with our team."
      plans={[
        {
          id: 'starter',
          title: 'Starter',
          description:
            'Perfect for small teams or startups looking to get their first SaaS product off the ground.',
          price: 'Talk to Us for Free',
          features: [
            { title: 'Initial consultation and planning' },
            { title: 'UI/UX review and recommendations' },
            { title: 'Web app prototype' },
            { title: 'Mobile app prototype' },
          ],
          action: {
            href: calUrl,
            label: 'Book Your Free Consultation',
            // target: '_blank',
            rel: 'noopener noreferrer',
          },
          isRecommended: true,
        },
        {
          id: 'growth',
          title: 'Growth',
          description:
            'For growing teams and products that need scalability, integrations, and advanced features.',
          price: 'Talk to Us for Free',
          features: [
            { title: 'Everything in Starter' },
            { title: 'Custom SaaS architecture design' },
            { title: 'API and third-party integrations' },
            { title: 'Scalable cloud deployment' },
            { title: 'Ongoing support and optimization' },
          ],
          action: {
            href: calUrl,
            label: 'Book Your Free Consultation',
            // target: '_blank',
            rel: 'noopener noreferrer',
          },
        },
        {
          id: 'enterprise',
          title: 'Enterprise',
          description:
            'Tailored solutions for large businesses or complex SaaS products requiring full-scale support.',
          price: 'Talk to Us for Free',
          features: [
            { title: 'Everything in Growth' },
            { title: 'Dedicated account manager' },
            { title: 'Custom features and integrations' },
            { title: 'Priority support' },
            { title: 'Team training and onboarding' },
          ],
          action: {
            href: calUrl,
            label: 'Book Your Free Consultation',
            // target: '_blank',
            rel: 'noopener noreferrer',
          },
        },
      ]}
    >
      <Text p="8" textAlign="center" color="muted">
        All consultations are free. No obligation. Let’s talk about building
        your SaaS product.
      </Text>
    </Pricing>
  )
}

const FaqSection = () => {
  return <Faq {...faq} />
}
export default Home
