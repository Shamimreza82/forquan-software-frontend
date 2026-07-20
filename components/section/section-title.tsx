import { cn } from '#components/ui/utils'

export interface SectionTitleProps {
  title: React.ReactNode
  description?: React.ReactNode
  align?: 'left' | 'center'
  variant?: 'default' | 'dark' | 'light'
  className?: string
}

const variantClasses: Record<string, { wrapper: string; title: string; description: string }> = {
  default: {
    wrapper: 'mb-10 text-center md:text-left',
    title: '',
    description: 'text-gray-500',
  },
  dark: {
    wrapper: 'mb-10',
    title: 'text-gray-800',
    description: 'text-gray-700',
  },
  light: {
    wrapper: 'mb-10',
    title: 'text-white',
    description: 'text-gray-200',
  },
}

const sizeClasses: Record<string, { wrapper: string; title: string; description: string }> = {
  lg: {
    wrapper: 'mb-10',
    title: 'text-2xl md:text-4xl',
    description: 'text-xl md:text-2xl',
  },
  xl: {
    wrapper: 'mb-14',
    title: 'text-2xl lg:text-4xl',
    description: 'text-xl lg:text-2xl',
  },
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  description,
  align = 'center',
  variant = 'default',
  className,
  ...rest
}) => {
  const v = variantClasses[variant]
  const s = sizeClasses.xl

  return (
    <div
      className={cn(v.wrapper, s.wrapper, className)}
      style={{ textAlign: align }}
      {...rest}
    >
      <h2 className={cn('font-heading font-bold w-full', v.title, s.title)}>
        {title}
      </h2>
      {description && (
        <div
          className={cn('mt-2', v.description, s.description)}
          style={{ textAlign: align }}
        >
          {description}
        </div>
      )}
    </div>
  )
}
