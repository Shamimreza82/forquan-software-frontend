import NextLink from 'next/link'
import { FiArrowRight } from 'react-icons/fi'

import { FallInPlace } from '../motion/fall-in-place'

export interface AnnouncementBannerProps {
  title: string
  description: string
  href: string
  action?: string
}

export const AnnouncementBanner: React.FC<AnnouncementBannerProps> = (props) => {
  const { title, description, href, action } = props
  if (!title) {
    return null
  }

  return (
    <div className="absolute z-10 top-[100px] w-full">
      <div className="mx-auto w-full max-w-container-2xl px-8">
        <FallInPlace delay={1.4}>
          <NextLink href={href} legacyBehavior>
            <div
              className="relative flex items-center justify-center text-sm bg-white rounded-full max-w-[400px] mx-auto py-1 px-3 cursor-pointer transition-all duration-200 hover:shadow-md overflow-visible"
              style={{
                backgroundClip: 'padding-box',
                border: '2px solid transparent',
                backgroundOrigin: 'padding-box',
              }}
            >
              <div
                className="absolute inset-0 rounded-full -z-10"
                style={{
                  margin: '-2px',
                  background: 'linear-gradient(to right, #7c3aed, #06b6d4)',
                }}
              />
              <div className="flex items-center gap-2 z-10">
                <span className="font-semibold truncate">{title}</span>
                <span className="hidden md:block" dangerouslySetInnerHTML={{ __html: description }} />

                {action && (
                  <button className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 transition-colors">
                    Read more
                    <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0" />
                  </button>
                )}
              </div>
            </div>
          </NextLink>
        </FallInPlace>
      </div>
    </div>
  )
}
