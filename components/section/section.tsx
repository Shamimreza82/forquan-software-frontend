import { cn } from '#components/ui/utils'
import { Container } from '#components/ui'

export interface SectionProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'subtle' | 'solid' | 'alternate'
  innerWidth?: string
}

const variantClasses: Record<string, string> = {
  subtle: '',
  solid: 'bg-primary-400 text-white',
  alternate: 'bg-gray-50',
}

export const Section: React.FC<SectionProps> = ({
  children,
  innerWidth = 'container.lg',
  variant = 'subtle',
  className,
  ...rest
}) => {
  return (
    <div className={cn('py-28 px-4', variantClasses[variant], className)} {...rest}>
      <Container maxW={innerWidth} className="h-full">
        {children}
      </Container>
    </div>
  )
}
