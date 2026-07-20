import Link from 'next/link'
import { FaTwitter } from 'react-icons/fa'

export interface TestimonialProps {
  name: string
  description: React.ReactNode
  avatar: string
  href?: string
  children?: React.ReactNode
  className?: string
}

export const Testimonial = ({
  name,
  description,
  avatar,
  href,
  children,
  className = '',
}: TestimonialProps) => {
  return (
    <div className={`relative bg-white rounded-lg border border-gray-200 shadow-sm ${className}`.trim()}>
      <div className="flex flex-row items-center p-4">
        <img src={avatar} alt={name} className="w-8 h-8 rounded-full object-cover bg-transparent" />
        <div className="ml-4 flex flex-col gap-1">
          <h4 className="font-heading font-bold text-sm">{name}</h4>
          <p className="text-gray-500 text-xs">{description}</p>
        </div>
      </div>
      <div className="px-4 pb-4">
        {children}

        {href && (
          <Link href={href} className="absolute top-4 right-4 text-gray-500 hover:text-primary-400 transition-colors">
            <FaTwitter />
          </Link>
        )}
      </div>
    </div>
  )
}
