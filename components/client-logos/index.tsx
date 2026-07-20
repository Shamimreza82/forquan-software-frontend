'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import {
  SiAmazonwebservices,
  SiDocker,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTypescript,
} from 'react-icons/si'

const techLogos = [
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'AWS', icon: SiAmazonwebservices, color: '#FF9900' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
]

export const ClientLogos = () => {
  const doubledLogos = [...techLogos, ...techLogos]

  return (
    <div className="py-24 bg-white relative overflow-hidden">
      <div className="mx-auto w-full max-w-container-xl relative z-10 px-4">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold text-primary-500 mb-4 block tracking-wider uppercase">
              Our Tech Stack
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
              Technologies We Work With
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              We leverage modern, battle-tested technologies to build scalable
              and performant SaaS products.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="w-full overflow-hidden relative group">
        <div
          className="flex w-max gap-5 px-5 animate-marquee group-hover:[animation-play-state:paused]"
        >
          {doubledLogos.map((tech, i) => (
            <div
              key={`${tech.name}-${i}`}
              className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-md border border-gray-100 transition-all duration-300 hover:scale-105"
              style={{
                borderColor: tech.color,
                boxShadow: `0 0 0 2px ${tech.color}22, 0 4px 12px ${tech.color}22`,
              }}
            >
              {React.createElement(tech.icon, {
                className: 'w-5 h-5',
                style: { color: tech.color },
              })}
              <span className="font-bold text-sm whitespace-nowrap">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
