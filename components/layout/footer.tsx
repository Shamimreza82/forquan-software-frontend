import Link from 'next/link'
import { FiPhone, FiMail } from 'react-icons/fi'

import { Logo } from '#components/layout/logo'
import siteConfig from '#data/config'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="mx-auto w-full max-w-container-2xl px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="flex flex-col gap-6">
            <div className="flex">
              <div className="flex-1 h-8"><Logo /></div>
            </div>
            <p className="text-gray-400 text-sm max-w-[300px]">
              {siteConfig.seo.description}
            </p>
            <div className="flex gap-4">
              {siteConfig.footer?.links?.map(({ href, label }: { href: string; label: React.ReactNode }) => (
                <Link key={href as string} href={href} className="text-gray-400 hover:text-primary-400 transition-colors text-sm">
                  {label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <div className="flex items-center gap-2">
                <FiPhone className="text-primary-400" />
                <span className="text-gray-400 text-sm">+880 1719 317307</span>
              </div>
              <div className="flex items-center gap-2">
                <FiMail className="text-primary-400" />
                <span className="text-gray-400 text-sm">mohammadshamimreza23393@gmail.com</span>
              </div>
            </div>
          </div>

          <FooterColumn title="Services">
            {[
              { label: 'Web App Development', href: '/services' },
              { label: 'Mobile App Development', href: '/services' },
              { label: 'UI/UX Design', href: '/services' },
              { label: 'SaaS Scaling & Optimization', href: '/services' },
            ].map((link) => (
              <FooterLink key={link.label} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Company">
            {[
              { label: 'About', href: '/about' },
              { label: 'Portfolio', href: '/portfolio' },
              { label: 'Pricing', href: '#pricing' },
              { label: 'FAQ', href: '#faq' },
            ].map((link) => (
              <FooterLink key={link.label} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Resources">
            {[
              { label: 'Blog', href: '#' },
              { label: 'Contact', href: '/contact' },
              { label: 'Book Consultation', href: 'https://cal.com/yourusername' },
            ].map((link) => (
              <FooterLink key={link.label} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 mt-10 border-t border-gray-700">
          <p className="text-gray-500 text-sm">{siteConfig.footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}

export const FooterColumn: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => {
  return (
    <div className="flex flex-col items-start gap-3">
      <h4 className="text-primary-400 text-sm font-semibold uppercase tracking-wider">
        {title}
      </h4>
      {children}
    </div>
  )
}

export const FooterLink: React.FC<{ href: string; children: React.ReactNode }> = ({
  href,
  children,
}) => {
  return (
    <Link
      href={href}
      className="text-gray-400 text-sm no-underline hover:text-primary-400 transition-colors duration-200"
    >
      {children}
    </Link>
  )
}
