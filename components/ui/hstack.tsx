import * as React from 'react'
import { Stack, StackProps } from './stack'

export interface HStackProps extends Omit<StackProps, 'direction'> {}

export const HStack = React.forwardRef<HTMLDivElement, HStackProps>(
  (props, ref) => <Stack ref={ref} direction="row" {...props} />,
)

HStack.displayName = 'HStack'
