import * as React from 'react'
import { Stack, StackProps } from './stack'

export interface VStackProps extends Omit<StackProps, 'direction'> {}

export const VStack = React.forwardRef<HTMLDivElement, VStackProps>(
  (props, ref) => <Stack ref={ref} direction="column" {...props} />,
)

VStack.displayName = 'VStack'
