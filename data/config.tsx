import { FaLinkedin } from 'react-icons/fa'
import { FiCheck } from 'react-icons/fi'

import { Logo } from './logo'

const siteConfig = {
  logo: Logo,
  seo: {
    title: 'Forquan Software',
    description:
      'Forquan Software helps startups and enterprises build and scale modern SaaS products.',
  },
  termsUrl: '#',
  privacyUrl: '#',
  header: {
    links: [
      // {
      //   id: 'features',
      //   label: 'Features',
      // },
      {
        id: 'pricing',
        label: 'Pricing',
      },
      {
        id: 'faq',
        label: 'FAQ',
      },
      // {
      //   label: 'Login',
      //   href: '/login',
      // },
      // {
      //   label: 'Sign Up',
      //   href: '/signup',
      //   variant: 'primary',
      // },
    ],
  },
  footer: {
    copyright: (
      <>
        © {new Date().getFullYear()} Forquan Software — Built & owned by{' '}
        <a
          href="https://shamim.fitraat.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Md Shamim Reza
        </a>
      </>
    ),
    links: [
      {
        href: 'mailto:mohammadshamimreza23393@gmail.com',
        label: 'Contact',
      },
      {
        href: 'https://www.linkedin.com/in/mohammad-shamim-reza-93266b243/',
        label: <FaLinkedin size="14" />,
      },
      // {
      //   href: 'https://github.com/mohammadShamimReza',
      //   label: <FaGithub size="14" />,
      // },
    ],
  },
  signup: {
    title: 'Start building with Forquan Software',
    features: [
      {
        icon: FiCheck,
        title: 'Accessible',
        description: 'All components strictly follow WAI-ARIA standards.',
      },
      {
        icon: FiCheck,
        title: 'Themable',
        description:
          'Fully customize all components to your brand with theme support and style props.',
      },
      {
        icon: FiCheck,
        title: 'Composable',
        description:
          'Compose components to fit your needs and mix them together to create new ones.',
      },
      {
        icon: FiCheck,
        title: 'Productive',
        description:
          'Designed to reduce boilerplate and fully typed, build your product at speed.',
      },
    ],
  },
}

export default siteConfig
