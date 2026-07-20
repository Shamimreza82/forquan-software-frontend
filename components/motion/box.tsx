import { HTMLMotionProps, motion } from 'framer-motion'

export interface MotionBoxProps extends HTMLMotionProps<'div'> {
  children?: React.ReactNode
}

export const MotionBox = motion.div as React.FC<any>
