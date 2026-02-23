'use client'

import {
    Box,
    Container,
    Grid,
    Heading,
    Icon,
    Text,
    VStack,
    chakra,
} from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { FiShield, FiTrendingUp, FiUsers, FiZap } from 'react-icons/fi'

// ✅ Correct Chakra + Motion integration
const MotionDiv = chakra(motion.div)

const items = [
  {
    title: 'Built for Scale',
    description:
      'Our SaaS architecture handles growth, high traffic, and global users.',
    icon: FiTrendingUp,
  },
  {
    title: 'Secure & Reliable',
    description:
      'Enterprise-grade security and performance optimization built-in.',
    icon: FiShield,
  },
  {
    title: 'Fast Development',
    description:
      'Modern workflows reduce time-to-market and speed up delivery.',
    icon: FiZap,
  },
  {
    title: 'Client-Centered',
    description:
      'We collaborate closely to deliver solutions aligned with your goals.',
    icon: FiUsers,
  },
]

// Animation variants
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export const WhyChooseUs = () => {
  return (
    <Box position="relative" py={28} overflow="hidden">
      {/* Gradient Glow Background */}
      <Box
        position="absolute"
        top="-120px"
        left="50%"
        transform="translateX(-50%)"
        w="700px"
        h="700px"
        bgGradient="radial(primary.300, transparent 70%)"
        filter="blur(120px)"
        opacity={0.25}
        zIndex={0}
      />

      <Container maxW="container.xl" position="relative" zIndex={1}>
        {/* Section Heading */}
        <MotionDiv
          textAlign="center"
          mb={20}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 } as any}
                  viewport={{ once: true }}
        >
          <Heading size="2xl" mb={4}>
            Why Choose Forquan Software
          </Heading>
          <Text fontSize="lg" color="gray.500">
            We build SaaS platforms designed for growth, reliability, and
            long-term success.
          </Text>
        </MotionDiv>

        {/* Cards Grid */}
        <MotionDiv
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <Grid
            templateColumns={{
              base: '1fr',
              md: '1fr 1fr',
              lg: 'repeat(4, 1fr)',
            }}
            gap={10}
          >
            {items.map((item, index) => (
              <MotionDiv
                key={index}
                variants={itemVariants}
                p={8}
                rounded="2xl"
                bg="white"
                _dark={{ bg: 'gray.800' }}
                shadow="lg"
                whileHover={{ y: -10, scale: 1.03 }}
transition={{ type: 'spring', stiffness: 200 } as any}              >
                <VStack align="flex-start" spacing={5}>
                  <Icon as={item.icon} boxSize={9} color="primary.500" />
                  <Heading size="md">{item.title}</Heading>
                  <Text color="gray.500">{item.description}</Text>
                </VStack>
              </MotionDiv>
            ))}
          </Grid>
        </MotionDiv>
      </Container>
    </Box>
  )
}
