'use client'

import {
    Box,
    ButtonGroup,
    Container,
    Flex,
    Heading,
    IconButton,
    Stack,
    Tag,
    Text,
    VStack,
    Wrap,
    useClipboard,
} from '@chakra-ui/react'
import { Br } from '@saas-ui/react'
import type { NextPage } from 'next'
import Image from 'next/image'
import {
    FiBox,
    FiCheck,
    FiCode,
    FiCopy,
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
import { FallInPlace } from '#components/motion/fall-in-place'
import { Pricing } from '#components/pricing/pricing'
import { Testimonial, Testimonials } from '#components/testimonials'
import { Em } from '#components/typography'
import { WhyChooseUs } from '#components/why-choose-us'
import faq from '#data/faq'
import pricing from '#data/pricing'
import testimonials from '#data/testimonials'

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
              <FallInPlace>
                Forquan Software
                <Br /> Building & Scaling SaaS
              </FallInPlace>
            }
            description={
              <FallInPlace delay={0.4} fontWeight="medium">
                We help startups and enterprises{' '}
                <Em>design, develop, and scale</Em> SaaS products with modern
                web and mobile technologies and best practices.
              </FallInPlace>
            }
          >
            <FallInPlace delay={0.8}>
              <ButtonGroup spacing={4} alignItems="center">
                <ButtonLink colorScheme="primary" size="lg" href="/signup">
                  Contact Us
                </ButtonLink>
                <ButtonLink size="lg" href="/portfolio" variant="outline">
                  Our Work
                </ButtonLink>
              </ButtonGroup>
            </FallInPlace>
          </Hero>
          <Box
            height="600px"
            position="absolute"
            display={{ base: 'none', lg: 'block' }}
            left={{ lg: '60%', xl: '55%' }}
            width="80vw"
            maxW="1100px"
            margin="0 auto"
          >
            <FallInPlace delay={1}>
              <Box overflow="hidden" height="100%">
                <Image
                  src="/static/screenshots/list.png"
                  width={1200}
                  height={762}
                  alt="Screenshot of a ListPage in Saas UI Pro"
                  quality="75"
                  priority
                />
              </Box>
            </FallInPlace>
          </Box>
        </Stack>
      </Container>
      <WhyChooseUs />
    </Box>
  )
}

const HighlightsSection = () => {
  const { value, onCopy, hasCopied } = useClipboard('yarn add @saas-ui/react')
  return (
    <Highlights>
      <HighlightsItem colSpan={[1, null, 2]} title="Core components">
        <VStack alignItems="flex-start" spacing="8">
          <Text color="muted" fontSize="xl">
            Get started for free with <Em>30+ open source components</Em>.
            Including authentication screens with Clerk, Supabase and Magic.
            Fully functional forms with React Hook Form. Data tables with React
            Table.
          </Text>
          <Flex
            rounded="full"
            borderWidth="1px"
            flexDirection="row"
            alignItems="center"
            py="1"
            ps="8"
            pe="2"
            bg="primary.900"
            _dark={{ bg: 'gray.900' }}
          >
            <Box>
              <Text color="yellow.400" display="inline">
                yarn add
              </Text>{' '}
              <Text color="cyan.300" display="inline">
                @saas-ui/react
              </Text>
            </Box>
            <IconButton
              icon={hasCopied ? <FiCheck /> : <FiCopy />}
              aria-label="Copy install command"
              onClick={onCopy}
              variant="ghost"
              ms="4"
              isRound
              color="white"
            />
          </Flex>
        </VStack>
      </HighlightsItem>
      <HighlightsItem title="Solid foundations">
        <Text color="muted" fontSize="lg">
          We don&apos;t like to re-invent the wheel, neither should you. We
          selected the most productive and established tools in the scene and
          build Saas UI on top of it.
        </Text>
      </HighlightsItem>
      <HighlightsTestimonialItem
        name="Renata Alink"
        description="Founder"
        avatar="/static/images/avatar.jpg"
        gradient={['pink.200', 'purple.500']}
      >
        “Saas UI helped us set up a beautiful modern UI in no time. It saved us
        hundreds of hours in development time and allowed us to focus on
        business logic for our specific use-case from the start.”
      </HighlightsTestimonialItem>
      <HighlightsItem
        colSpan={[1, null, 2]}
        title="Start your next idea two steps ahead"
      >
        <Text color="muted" fontSize="lg">
          We took care of all your basic frontend needs, so you can start
          building functionality that makes your product unique.
        </Text>
        <Wrap mt="8">
          {[
            'authentication',
            'navigation',
            'crud',
            'settings',
            'multi-tenancy',
            'layouts',
            'billing',
            'a11y testing',
            'server-side rendering',
            'documentation',
            'onboarding',
            'storybooks',
            'theming',
            'upselling',
            'unit testing',
            'feature flags',
            'responsiveness',
          ].map((value) => (
            <Tag
              key={value}
              variant="subtle"
              colorScheme="purple"
              rounded="full"
              px="3"
            >
              {value}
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
  return (
    <Pricing {...pricing}>
      <Text p="8" textAlign="center" color="muted">
        VAT may be applicable depending on your location.
      </Text>
    </Pricing>
  )
}
const FaqSection = () => {
  return <Faq {...faq} />
}
export default Home
