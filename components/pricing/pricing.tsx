import { FiCheck } from 'react-icons/fi'

import {
  ButtonLink,
  ButtonLinkProps,
} from '#components/button-link/button-link'
import { BackgroundGradient } from '#components/gradients/background-gradient'
import { Section, SectionProps, SectionTitle } from '#components/section'

export interface PricingPlan {
  id: string
  title: React.ReactNode
  description: React.ReactNode
  price: React.ReactNode
  features: Array<PricingFeatureProps | null>
  action: ButtonLinkProps & { label?: string }
  isRecommended?: boolean
}

export interface PricingProps extends SectionProps {
  description: React.ReactNode
  plans: Array<PricingPlan>
}

export const Pricing: React.FC<PricingProps> = (props) => {
  const { children, plans, title, description, ...rest } = props

  return (
    <Section id="pricing" className="relative" {...rest}>
      <BackgroundGradient />
      <div className="relative z-10">
        <SectionTitle title={title} description={description} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {plans?.map((plan) => (
            <PricingBox
              key={plan.id}
              title={plan.title}
              description={plan.description}
              price={plan.price}
              className={plan.isRecommended ? 'border-primary-500' : ''}
            >
              <PricingFeatures>
                {plan.features.map((feature, i) =>
                  feature ? (
                    <PricingFeature key={i} {...feature} />
                  ) : (
                    <br key={i} />
                  ),
                )}
              </PricingFeatures>
              <ButtonLink colorScheme="primary" {...plan.action}>
                {plan.action.label || 'Sign Up'}
              </ButtonLink>
            </PricingBox>
          ))}
        </div>

        {children}
      </div>
    </Section>
  )
}

const PricingFeatures: React.FC<React.PropsWithChildren<{}>> = ({
  children,
}) => {
  return (
    <div className="flex flex-col items-stretch gap-4 mb-8 flex-1">
      {children}
    </div>
  )
}

export interface PricingFeatureProps {
  title: React.ReactNode
  iconColor?: string
}

const PricingFeature: React.FC<PricingFeatureProps> = (props) => {
  const { title } = props
  return (
    <div className="flex items-center gap-2">
      <FiCheck className="text-primary-500 flex-shrink-0" />
      <span className="flex-1 text-sm">{title}</span>
    </div>
  )
}

export interface PricingBoxProps {
  title: React.ReactNode
  description: React.ReactNode
  price: React.ReactNode
  children?: React.ReactNode
  className?: string
}

const PricingBox: React.FC<PricingBoxProps> = (props) => {
  const { title, description, price, children, className, ...rest } = props
  return (
    <div
      className={`z-10 bg-white/60 rounded-lg p-8 flex-1 flex flex-col items-stretch border border-gray-200 ${className || ''}`}
      {...rest}
    >
      <h3 className="font-heading font-bold text-lg mb-2">{title}</h3>
      <div className="text-gray-500">{description}</div>
      <div className="text-2xl font-bold py-4">{price}</div>
      <div className="flex flex-col items-stretch gap-4 flex-1">
        {children}
      </div>
    </div>
  )
}
