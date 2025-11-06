'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaArrowRight, FaSpinner, FaDumbbell, FaUser } from 'react-icons/fa'

const services = [
  {
    title: 'Pilates Mat',
    description: 'Antrenament clasic pe covoraș, perfect pentru începători și avansați',
    color: 'from-pink-soft to-pink-pastel',
    icon: FaSpinner,
  },
  {
    title: 'Pilates Reformer',
    description: 'Echipament specializat pentru antrenament intensiv și precis',
    color: 'from-orange-light to-orange-accent',
    icon: FaDumbbell,
  },
  {
    title: 'Pilates Private',
    description: 'Sesiuni one-on-one personalizate pentru rezultate optime',
    color: 'from-cream-dark to-cream',
    icon: FaUser,
  },
]

export default function ServicesPreview() {
  return (
    <section className="section-container bg-white">
      <div className="text-center mb-16" data-aos="fade-up">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-4">
          Serviciile <span className="gradient-text">noastre</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Oferim varietate de clase adaptate nevoilor tale
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {services.map((service, index) => (
          <motion.div
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            whileHover={{ y: -10 }}
            className="card-premium group cursor-pointer"
          >
            <div className={`relative h-64 overflow-hidden bg-gradient-to-br ${service.color} flex items-center justify-center`}>
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-32 h-32 bg-white/30 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-white/30 rounded-full blur-3xl"></div>
              </div>
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.5 }}
                className="relative z-10"
              >
                <service.icon className="text-7xl text-orange-accent opacity-70 group-hover:opacity-100 transition-opacity" />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-display font-bold text-gray-800 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {service.description}
              </p>
              <Link
                href="/servicii"
                className="inline-flex items-center text-orange-accent font-semibold group-hover:text-orange-dark transition-colors"
              >
                Află mai mult
                <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center" data-aos="fade-up">
        <Link href="/servicii">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            Vezi toate serviciile
          </motion.button>
        </Link>
      </div>
    </section>
  )
}

