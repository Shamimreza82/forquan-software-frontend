'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'

import { Section } from '#components/section'
import { BackgroundGradient } from '#components/gradients/background-gradient'

const MotionBox = motion.div as React.FC<any>

const contactInfo = [
  {
    icon: FiPhone,
    label: 'Phone',
    value: '+880 1719 317307',
    href: 'tel:01719317307',
  },
  {
    icon: FiMail,
    label: 'Email',
    value: 'mohammadshamimreza23393@gmail.com',
    href: 'mailto:mohammadshamimreza23393@gmail.com',
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: 'Bangladesh',
    href: null,
  },
]

const Contact: React.FC = () => {
  return (
    <div>
      <Section variant="alternate">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="flex-1 flex flex-col gap-8 items-stretch">
            <div>
              <h2 className="font-heading font-bold text-2xl mb-2">
                Send Us a Message
              </h2>
              <p className="text-gray-500">
                Fill out the form below and we will get back to you within 24 hours.
              </p>
            </div>
            <ContactForm />
          </div>
          <div className="flex-1 flex flex-col gap-8 items-stretch">
            <div>
              <h2 className="font-heading font-bold text-2xl mb-2">
                Contact Information
              </h2>
              <p className="text-gray-500">
                You can also reach us directly through any of the channels below.
              </p>
            </div>
            {contactInfo.map((item) => (
              <div key={item.label} className="flex gap-4 items-start">
                <div className="p-3 bg-orange-50 rounded-lg text-primary-500">
                  {React.createElement(item.icon, { className: 'w-5 h-5' })}
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-500">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-base font-medium hover:text-primary-500 transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-base font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  )
}

const ContactForm: React.FC = () => {
  return (
    <MotionBox
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-5 items-stretch">
        <div className="flex flex-col md:flex-row gap-5">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              placeholder="Your name"
              className="w-full px-4 py-2.5 text-base border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 placeholder-gray-400 transition-colors"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 text-base border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 placeholder-gray-400 transition-colors"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            placeholder="+880 1719 317307"
            className="w-full px-4 py-2.5 text-base border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 placeholder-gray-400 transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            placeholder="Tell us about your project..."
            rows={5}
            className="w-full px-4 py-2.5 text-base border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 placeholder-gray-400 transition-colors resize-y"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-primary-500 text-white hover:bg-primary-600 px-7 py-3 text-lg self-start"
        >
          Send Message
        </button>
      </form>
    </MotionBox>
  )
}

export default Contact
