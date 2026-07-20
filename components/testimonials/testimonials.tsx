import { Section, SectionProps, SectionTitle, SectionTitleProps } from '#components/section'

export interface TestimonialsProps
  extends Omit<SectionProps, 'title'>,
    Pick<SectionTitleProps, 'title' | 'description'> {
  columns?: number | { base?: number; sm?: number; md?: number; lg?: number; xl?: number }
}

export const Testimonials: React.FC<TestimonialsProps> = (props) => {
  const { children, title, columns = { base: 1, lg: 2 }, ...rest } = props
  return (
    <Section {...rest}>
      <SectionTitle title={title} />
      <div
        className="grid gap-8"
        style={{
          gridTemplateColumns: typeof columns === 'number'
            ? `repeat(${columns}, 1fr)`
            : undefined,
        }}
      >
        {typeof columns !== 'number' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {children}
          </div>
        )}
        {typeof columns === 'number' && children}
      </div>
    </Section>
  )
}
