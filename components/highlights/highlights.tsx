import { Section, SectionProps } from '#components/section'
import { Testimonial, TestimonialProps } from '#components/testimonials'

export interface HighlightBoxProps {
  title?: React.ReactNode
  colSpan?: number | number[]
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
  id?: string
}

export const HighlightsItem: React.FC<HighlightBoxProps> = (props) => {
  const { children, title, className, ...rest } = props
  return (
    <div
      className="bg-white rounded-lg p-8 flex-1 flex flex-col items-start overflow-hidden relative"
      {...rest}
    >
      {title && (
        <h3 className="font-heading font-bold text-3xl mb-8">{title}</h3>
      )}
      {children}
    </div>
  )
}

export const HighlightsTestimonialItem: React.FC<
  HighlightBoxProps & TestimonialProps & { gradient: [string, string] }
> = (props) => {
  const {
    name,
    description,
    avatar,
    children,
    gradient = ['primary.500', 'secondary.500'],
    ...rest
  } = props

  return (
    <HighlightsItem
      className="justify-center p-4 relative"
      {...rest}
    >
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `linear-gradient(to bottom right, ${gradient[0]}, ${gradient[1]})`,
          opacity: 0.8,
        }}
      />
      <Testimonial
        name={name}
        description={
          <span className="text-black">{description}</span>
        }
        avatar={avatar}
        className="border-0 bg-transparent shadow-none text-black relative"
      >
        {children}
      </Testimonial>
    </HighlightsItem>
  )
}

export const Highlights: React.FC<SectionProps> = (props) => {
  const { children, ...rest } = props

  return (
    <Section
      innerWidth="container.xl"
      className="relative overflow-hidden"
      {...rest}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
        {children}
      </div>
    </Section>
  )
}
