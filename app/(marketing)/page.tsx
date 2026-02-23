'use client';

import { Box, ButtonGroup, Container, Flex, Heading, IconButton, Stack, Tag, Text, VStack, Wrap, useClipboard } from '@chakra-ui/react';
import { Br } from '@saas-ui/react';
import type { Metadata, NextPage } from 'next';
import Image from 'next/image';
import { FiBox, FiCheck, FiCode, FiCopy, FiGrid, FiLock, FiSearch, FiSliders, FiTrendingUp, FiUsers, FiZap } from 'react-icons/fi';



import * as React from 'react';



import { ButtonLink } from '#components/button-link/button-link';
import { Faq } from '#components/faq';
import { Features } from '#components/features';
import { BackgroundGradient } from '#components/gradients/background-gradient';
import { Hero } from '#components/hero';
import { Highlights, HighlightsItem, HighlightsTestimonialItem } from '#components/highlights';
import { FallInPlace } from '#components/motion/fall-in-place';
import { Pricing } from '#components/pricing/pricing';
import { Testimonial, Testimonials } from '#components/testimonials';
import { Em } from '#components/typography';
import { WhyChooseUs } from '#components/why-choose-us';
import faq from '#data/faq';
import pricing from '#data/pricing';
import testimonials from '#data/testimonials';


export const meta: Metadata = {
  title: 'Saas UI Landingspage',
  description: 'Free SaaS landingspage starter kit',
}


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
             We help startups and enterprises <Em>design, develop, and scale</Em>{' '}
                SaaS products with modern web and mobile technologies and best practices.
              </FallInPlace>
            }
          >
            <FallInPlace delay={0.8}>
              
              <ButtonGroup spacing={4} alignItems="center">
                <ButtonLink colorScheme="primary" size="lg" href="/signup">
                  Contact Us
                </ButtonLink>
            <ButtonLink
                  size="lg"
                  href="/portfolio"
                  variant="outline"
                >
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
          Forquan Software helps startups and enterprises design, build,
          and scale powerful SaaS products.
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

// 'use client';

// import { Box, ButtonGroup, Container, Flex, HStack, Heading, IconButton, Stack, Tag, Text, VStack, Wrap, useClipboard } from '@chakra-ui/react';
// import { Br } from '@saas-ui/react';
// import type { Metadata, NextPage } from 'next';
// import Image from 'next/image';
// import { FiCheck, FiCode, FiCopy, FiFlag, FiSliders, FiSmile, FiTerminal, FiTrendingUp } from 'react-icons/fi';



// import * as React from 'react';



// import { ButtonLink } from '#components/button-link/button-link';
// import { Faq } from '#components/faq';
// import { Features } from '#components/features';
// import { BackgroundGradient } from '#components/gradients/background-gradient';
// import { Hero } from '#components/hero';
// import { Highlights, HighlightsItem, HighlightsTestimonialItem } from '#components/highlights';
// import { ChakraLogo, NextjsLogo } from '#components/logos';
// import { FallInPlace } from '#components/motion/fall-in-place';
// import { Testimonials } from '#components/testimonials';
// import { Em } from '#components/typography';
// import faq from '#data/faq';
// import testimonials from '#data/testimonials';


// 'use client'

// import {
//   Box,
//   ButtonGroup,
//   Container,
//   Flex,
//   HStack,
//   Heading,
//   Icon,
//   IconButton,
//   Stack,
//   Tag,
//   Text,
//   VStack,
//   Wrap,
//   useClipboard,
// } from '@chakra-ui/react'
// import { Br, Link } from '@saas-ui/react'
// import type { Metadata, NextPage } from 'next'
// import Image from 'next/image'
// import {
//   FiArrowRight,
//   FiBox,
//   FiCheck,
//   FiCode,
//   FiCopy,
//   FiFlag,
//   FiGrid,
//   FiLock,
//   FiSearch,
//   FiSliders,
//   FiSmile,
//   FiTerminal,
//   FiThumbsUp,
//   FiToggleLeft,
//   FiTrendingUp,
//   FiUserPlus,
// } from 'react-icons/fi'

// import * as React from 'react'

// import { ButtonLink } from '#components/button-link/button-link'
// import { Faq } from '#components/faq'
// import { Features } from '#components/features'
// import { BackgroundGradient } from '#components/gradients/background-gradient'
// import { Hero } from '#components/hero'
// import {
//   Highlights,
//   HighlightsItem,
//   HighlightsTestimonialItem,
// } from '#components/highlights'
// import { ChakraLogo, NextjsLogo } from '#components/logos'
// import { FallInPlace } from '#components/motion/fall-in-place'
// import { Pricing } from '#components/pricing/pricing'
// import { Testimonial, Testimonials } from '#components/testimonials'
// import { Em } from '#components/typography'
// import faq from '#data/faq'
// import pricing from '#data/pricing'
// import testimonials from '#data/testimonials'

// export const meta: Metadata = {
//   title: 'Saas UI Landingspage',
//   description: 'Free SaaS landingspage starter kit',
// }

// const Home: NextPage = () => {
//   return (
//     <Box>
//       <HeroSection />

//       <HighlightsSection />

//       <FeaturesSection />

//       <TestimonialsSection />

//       <PricingSection />

//       <FaqSection />
//     </Box>
//   )
// }

// const HeroSection: React.FC = () => {
//   return (
//     <Box position="relative" overflow="hidden">
//       <BackgroundGradient height="100%" zIndex="-1" />
//       <Container maxW="container.xl" pt={{ base: 40, lg: 60 }} pb="40">
//         <Stack direction={{ base: 'column', lg: 'row' }} alignItems="center">
//           <Hero
//             id="home"
//             justifyContent="flex-start"
//             px="0"
//             title={
//               <FallInPlace>
//                 Build beautiful
//                 <Br /> software faster
//               </FallInPlace>
//             }
//             description={
//               <FallInPlace delay={0.4} fontWeight="medium">
//                 Saas UI is a <Em>React component library</Em>
//                 <Br /> that doesn&apos;t get in your way and helps you <Br />{' '}
//                 build intuitive SaaS products with speed.
//               </FallInPlace>
//             }
//           >
//             <FallInPlace delay={0.8}>
//               <HStack pt="4" pb="12" spacing="8">
//                 <NextjsLogo height="28px" /> <ChakraLogo height="20px" />
//               </HStack>

//               <ButtonGroup spacing={4} alignItems="center">
//                 <ButtonLink colorScheme="primary" size="lg" href="/signup">
//                   Sign Up
//                 </ButtonLink>
//                 <ButtonLink
//                   size="lg"
//                   href="https://demo.saas-ui.dev"
//                   variant="outline"
//                   rightIcon={
//                     <Icon
//                       as={FiArrowRight}
//                       sx={{
//                         transitionProperty: 'common',
//                         transitionDuration: 'normal',
//                         '.chakra-button:hover &': {
//                           transform: 'translate(5px)',
//                         },
//                       }}
//                     />
//                   }
//                 >
//                   View demo
//                 </ButtonLink>
//               </ButtonGroup>
//             </FallInPlace>
//           </Hero>
//           <Box
//             height="600px"
//             position="absolute"
//             display={{ base: 'none', lg: 'block' }}
//             left={{ lg: '60%', xl: '55%' }}
//             width="80vw"
//             maxW="1100px"
//             margin="0 auto"
//           >
//             <FallInPlace delay={1}>
//               <Box overflow="hidden" height="100%">
//                 <Image
//                   src="/static/screenshots/list.png"
//                   width={1200}
//                   height={762}
//                   alt="Screenshot of a ListPage in Saas UI Pro"
//                   quality="75"
//                   priority
//                 />
//               </Box>
//             </FallInPlace>
//           </Box>
//         </Stack>
//       </Container>

//       <Features
//         id="benefits"
//         columns={[1, 2, 4]}
//         iconSize={4}
//         innerWidth="container.xl"
//         pt="20"
//         features={[
//           {
//             title: 'Accessible',
//             icon: FiSmile,
//             description: 'All components strictly follow WAI-ARIA standards.',
//             iconPosition: 'left',
//             delay: 0.6,
//           },
//           {
//             title: 'Themable',
//             icon: FiSliders,
//             description:
//               'Fully customize all components to your brand with theme support and style props.',
//             iconPosition: 'left',
//             delay: 0.8,
//           },
//           {
//             title: 'Composable',
//             icon: FiGrid,
//             description:
//               'Compose components to fit your needs and mix them together to create new ones.',
//             iconPosition: 'left',
//             delay: 1,
//           },
//           {
//             title: 'Productive',
//             icon: FiThumbsUp,
//             description:
//               'Designed to reduce boilerplate and fully typed, build your product at speed.',
//             iconPosition: 'left',
//             delay: 1.1,
//           },
//         ]}
//         reveal={FallInPlace}
//       />
//     </Box>
//   )
// }

// const HighlightsSection = () => {
//   const { value, onCopy, hasCopied } = useClipboard('yarn add @saas-ui/react')

//   return (
//     <Highlights>
//       <HighlightsItem colSpan={[1, null, 2]} title="Core components">
//         <VStack alignItems="flex-start" spacing="8">
//           <Text color="muted" fontSize="xl">
//             Get started for free with <Em>30+ open source components</Em>.
//             Including authentication screens with Clerk, Supabase and Magic.
//             Fully functional forms with React Hook Form. Data tables with React
//             Table.
//           </Text>

//           <Flex
//             rounded="full"
//             borderWidth="1px"
//             flexDirection="row"
//             alignItems="center"
//             py="1"
//             ps="8"
//             pe="2"
//             bg="primary.900"
//             _dark={{ bg: 'gray.900' }}
//           >
//             <Box>
//               <Text color="yellow.400" display="inline">
//                 yarn add
//               </Text>{' '}
//               <Text color="cyan.300" display="inline">
//                 @saas-ui/react
//               </Text>
//             </Box>
//             <IconButton
//               icon={hasCopied ? <FiCheck /> : <FiCopy />}
//               aria-label="Copy install command"
//               onClick={onCopy}
//               variant="ghost"
//               ms="4"
//               isRound
//               color="white"
//             />
//           </Flex>
//         </VStack>
//       </HighlightsItem>
//       <HighlightsItem title="Solid foundations">
//         <Text color="muted" fontSize="lg">
//           We don&apos;t like to re-invent the wheel, neither should you. We
//           selected the most productive and established tools in the scene and
//           build Saas UI on top of it.
//         </Text>
//       </HighlightsItem>
//       <HighlightsTestimonialItem
//         name="Renata Alink"
//         description="Founder"
//         avatar="/static/images/avatar.jpg"
//         gradient={['pink.200', 'purple.500']}
//       >
//         “Saas UI helped us set up a beautiful modern UI in no time. It saved us
//         hundreds of hours in development time and allowed us to focus on
//         business logic for our specific use-case from the start.”
//       </HighlightsTestimonialItem>
//       <HighlightsItem
//         colSpan={[1, null, 2]}
//         title="Start your next idea two steps ahead"
//       >
//         <Text color="muted" fontSize="lg">
//           We took care of all your basic frontend needs, so you can start
//           building functionality that makes your product unique.
//         </Text>
//         <Wrap mt="8">
//           {[
//             'authentication',
//             'navigation',
//             'crud',
//             'settings',
//             'multi-tenancy',
//             'layouts',
//             'billing',
//             'a11y testing',
//             'server-side rendering',
//             'documentation',
//             'onboarding',
//             'storybooks',
//             'theming',
//             'upselling',
//             'unit testing',
//             'feature flags',
//             'responsiveness',
//           ].map((value) => (
//             <Tag
//               key={value}
//               variant="subtle"
//               colorScheme="purple"
//               rounded="full"
//               px="3"
//             >
//               {value}
//             </Tag>
//           ))}
//         </Wrap>
//       </HighlightsItem>
//     </Highlights>
//   )
// }

// const FeaturesSection = () => {
//   return (
//     <Features
//       id="features"
//       title={
//         <Heading
//           lineHeight="short"
//           fontSize={['2xl', null, '4xl']}
//           textAlign="left"
//           as="p"
//         >
//           Not your standard
//           <Br /> dashboard template.
//         </Heading>
//       }
//       description={
//         <>
//           Saas UI Pro includes everything you need to build modern frontends.
//           <Br />
//           Use it as a template for your next product or foundation for your
//           design system.
//         </>
//       }
//       align="left"
//       columns={[1, 2, 3]}
//       iconSize={4}
//       features={[
//         {
//           title: '#components.',
//           icon: FiBox,
//           description:
//             'All premium components are available on a private NPM registery, no more copy pasting and always up-to-date.',
//           variant: 'inline',
//         },
//         {
//           title: 'Starterkits.',
//           icon: FiLock,
//           description:
//             'Example apps in Next.JS, Electron. Including authentication, billing, example pages, everything you need to get started FAST.',
//           variant: 'inline',
//         },
//         {
//           title: 'Documentation.',
//           icon: FiSearch,
//           description:
//             'Extensively documented, including storybooks, best practices, use-cases and examples.',
//           variant: 'inline',
//         },
//         {
//           title: 'Onboarding.',
//           icon: FiUserPlus,
//           description:
//             'Add user onboarding flows, like tours, hints and inline documentation without breaking a sweat.',
//           variant: 'inline',
//         },
//         {
//           title: 'Feature flags.',
//           icon: FiFlag,
//           description:
//             "Implement feature toggles for your billing plans with easy to use hooks. Connect Flagsmith, or other remote config services once you're ready.",
//           variant: 'inline',
//         },
//         {
//           title: 'Upselling.',
//           icon: FiTrendingUp,
//           description:
//             '#components and hooks for upgrade flows designed to make upgrading inside your app frictionless.',
//           variant: 'inline',
//         },
//         {
//           title: 'Themes.',
//           icon: FiToggleLeft,
//           description:
//             'Includes multiple themes with darkmode support, always have the perfect starting point for your next project.',
//           variant: 'inline',
//         },
//         {
//           title: 'Generators.',
//           icon: FiTerminal,
//           description:
//             'Extend your design system while maintaininig code quality and consistency with built-in generators.',
//           variant: 'inline',
//         },
//         {
//           title: 'Monorepo.',
//           icon: FiCode,
//           description: (
//             <>
//               All code is available as packages in a high-performance{' '}
//               <Link href="https://turborepo.com">Turborepo</Link>, you have full
//               control to modify and adjust it to your workflow.
//             </>
//           ),
//           variant: 'inline',
//         },
//       ]}
//     />
//   )
// }

// const TestimonialsSection = () => {
//   const columns = React.useMemo(() => {
//     return testimonials.items.reduce<Array<typeof testimonials.items>>(
//       (columns, t, i) => {
//         columns[i % 3].push(t)

//         return columns
//       },
//       [[], [], []],
//     )
//   }, [])

//   return (
//     <Testimonials
//       title={testimonials.title}
//       columns={[1, 2, 3]}
//       innerWidth="container.xl"
//     >
//       <>
//         {columns.map((column, i) => (
//           <Stack key={i} spacing="8">
//             {column.map((t, i) => (
//               <Testimonial key={i} {...t} />
//             ))}
//           </Stack>
//         ))}
//       </>
//     </Testimonials>
//   )
// }

// const PricingSection = () => {
//   return (
//     <Pricing {...pricing}>
//       <Text p="8" textAlign="center" color="muted">
//         VAT may be applicable depending on your location.
//       </Text>
//     </Pricing>
//   )
// }

// const FaqSection = () => {
//   return <Faq {...faq} />
// }

// export default Home


// export const meta: Metadata = {
//   title: 'Forquan Software - SaaS Development & Scaling',
//   description:
//     'Forquan Software helps startups and enterprises build, scale, and optimize SaaS products with modern web technologies.',
// }

// const Home: NextPage = () => {
//   return (
//     <Box>
//       <HeroSection />
//       <ServicesSection />
//       <ExpertiseSection />
//       <TestimonialsSection />
//       <FaqSection />
//     </Box>
//   )
// }

// // ================= Hero =================
// const HeroSection: React.FC = () => {
//   return (
//     <Box position="relative" overflow="hidden">
//       <BackgroundGradient height="100%" zIndex="-1" />
//       <Container maxW="container.xl" pt={{ base: 40, lg: 60 }} pb="40">
//         <Stack direction={{ base: 'column', lg: 'row' }} alignItems="center">
//           <Hero
//             id="home"
//             justifyContent="flex-start"
//             px="0"
//             title={
//               <FallInPlace>
//                 Forquan Software
//                 <Br /> Building & Scaling SaaS
//               </FallInPlace>
//             }
//             description={
//               <FallInPlace delay={0.4} fontWeight="medium">
//                 We help startups and enterprises <Em>design, develop, and scale</Em>{' '}
//                 SaaS products with modern web technologies and best practices.
//               </FallInPlace>
//             }
//           >
//             <FallInPlace delay={0.8}>
//               <HStack pt="4" pb="12" spacing="8">
//                 <NextjsLogo height="28px" /> <ChakraLogo height="20px" />
//               </HStack>

//               <ButtonGroup spacing={4} alignItems="center">
//                 <ButtonLink colorScheme="primary" size="lg" href="/contact">
//                   Contact Us
//                 </ButtonLink>
//                 <ButtonLink
//                   size="lg"
//                   href="/portfolio"
//                   variant="outline"
//                 >
//                   Our Work
//                 </ButtonLink>
//               </ButtonGroup>
//             </FallInPlace>
//           </Hero>
//           <Box
//             height="600px"
//             position="absolute"
//             display={{ base: 'none', lg: 'block' }}
//             left={{ lg: '60%', xl: '55%' }}
//             width="80vw"
//             maxW="1100px"
//             margin="0 auto"
//           >
//             <FallInPlace delay={1}>
//               <Box overflow="hidden" height="100%">
//                 <Image
//                   src="/static/images/saas-dashboard.png"
//                   width={1200}
//                   height={762}
//                   alt="Forquan Software SaaS Dashboard Example"
//                   quality={75}
//                   priority
//                 />
//               </Box>
//             </FallInPlace>
//           </Box>
//         </Stack>
//       </Container>
//     </Box>
//   )
// }

// // ================= Services =================
// const ServicesSection = () => {
//   const { value, onCopy, hasCopied } = useClipboard('yarn add forquan-saas')

//   return (
//     <Highlights>
//       <HighlightsItem colSpan={[1, null, 2]} title="Our Core Services">
//         <VStack alignItems="flex-start" spacing="8">
//           <Text color="muted" fontSize="xl">
//             Forquan Software specializes in building high-quality SaaS products, scaling existing platforms, and providing end-to-end solutions for web and mobile.
//           </Text>

//           <Flex
//             rounded="full"
//             borderWidth="1px"
//             flexDirection="row"
//             alignItems="center"
//             py="1"
//             ps="8"
//             pe="2"
//             bg="primary.900"
//             _dark={{ bg: 'gray.900' }}
//           >
//             <Box>
//               <Text color="yellow.400" display="inline">
//                 yarn add
//               </Text>{' '}
//               <Text color="cyan.300" display="inline">
//                 forquan-saas
//               </Text>
//             </Box>
//             <IconButton
//               icon={hasCopied ? <FiCheck /> : <FiCopy />}
//               aria-label="Copy command"
//               onClick={onCopy}
//               variant="ghost"
//               ms="4"
//               isRound
//               color="white"
//             />
//           </Flex>
//         </VStack>
//       </HighlightsItem>

//       <HighlightsItem title="Expertise in SaaS Scaling">
//         <Text color="muted" fontSize="lg">
//           We help SaaS companies scale by optimizing architecture, adding feature flags, automating workflows, and improving user experience.
//         </Text>
//       </HighlightsItem>

//       <HighlightsTestimonialItem
//         name="Jane Doe"
//         description="CEO, StartupX"
//         avatar="/static/images/avatar.jpg"
//         gradient={['pink.200', 'purple.500']}
//       >
//         “Forquan Software took our SaaS from prototype to full-scale product in record time. Their team is highly professional and solution-oriented.”
//       </HighlightsTestimonialItem>

//       <HighlightsItem colSpan={[1, null, 2]} title="Technologies & Tools">
//         <Wrap mt="8">
//           {[
//             'React',
//             'Next.js',
//             'Chakra UI',
//             'Node.js',
//             'TypeScript',
//             'Supabase',
//             'Firebase',
//             'Stripe',
//             'Turborepo',
//             'Storybook',
//             'CI/CD',
//             'Feature Flags',
//           ].map((value) => (
//             <Tag
//               key={value}
//               variant="subtle"
//               colorScheme="purple"
//               rounded="full"
//               px="3"
//             >
//               {value}
//             </Tag>
//           ))}
//         </Wrap>
//       </HighlightsItem>
//     </Highlights>
//   )
// }

// // ================= Expertise =================
// const ExpertiseSection = () => {
//   return (
//     <Features
//       id="expertise"
//       title={
//         <Heading lineHeight="short" fontSize={['2xl', null, '4xl']} as="p">
//           How We Help SaaS Companies
//         </Heading>
//       }
//       description={
//         <>
//           We deliver solutions for building, scaling, and optimizing SaaS products.
//         </>
//       }
//       align="left"
//       columns={[1, 2, 3]}
//       iconSize={4}
//       features={[
//         {
//           title: 'SaaS Development',
//           icon: FiCode,
//           description:
//             'End-to-end SaaS product development with React, Next.js, and modern backend solutions.',
//           variant: 'inline',
//         },
//         {
//           title: 'Feature Flags & Upgrades',
//           icon: FiFlag,
//           description:
//             'Implement advanced feature management and smooth upgrade flows for your SaaS.',
//           variant: 'inline',
//         },
//         {
//           title: 'Scalable Architecture',
//           icon: FiTrendingUp,
//           description:
//             'Design and optimize your platform for growth and high traffic.',
//           variant: 'inline',
//         },
//         {
//           title: 'Automation & CI/CD',
//           icon: FiTerminal,
//           description:
//             'Streamline development and deployment pipelines for faster iteration.',
//           variant: 'inline',
//         },
//         {
//           title: 'UI/UX Excellence',
//           icon: FiSmile,
//           description:
//             'Create intuitive and beautiful interfaces that delight users.',
//           variant: 'inline',
//         },
//         {
//           title: 'Theming & Branding',
//           icon: FiSliders,
//           description:
//             'Maintain a consistent brand experience across web and mobile platforms.',
//           variant: 'inline',
//         },
//       ]}
//     />
//   )
// }

// // ================= Testimonials =================
// const TestimonialsSection = () => {
//   const columns = React.useMemo(() => {
//     return testimonials.items.reduce<Array<typeof testimonials.items>>(
//       (columns, t, i) => {
//         columns[i % 3].push(t)
//         return columns
//       },
//       [[], [], []],
//     )
//   }, [])

//   return (
//     <Testimonials title="What Our Clients Say" columns={[1, 2, 3]} innerWidth="container.xl">
//       <>
//         {columns.map((column, i) => (
//           <Stack key={i} spacing="8">
//             {column.map((t, i) => (
//               <Testimonials title={"t.title"} key={i} {...t} />
//             ))}
//           </Stack>
//         ))}
//       </>
//     </Testimonials>
//   )
// }

// // ================= FAQ =================
// const FaqSection = () => {
//   return <Faq {...faq} />
// }

// export default Home