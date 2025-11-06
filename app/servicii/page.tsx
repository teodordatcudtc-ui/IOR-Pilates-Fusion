'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { FaCheck, FaArrowRight, FaSpinner, FaDumbbell, FaUser, FaUsers, FaHeart, FaTree } from 'react-icons/fa'

const services = [
  {
    title: 'Pilates Mat',
    description: 'Antrenament clasic pe covoraș, perfect pentru toate nivelurile. Clasele includ exerciții fundamentale de pilates care îmbunătățesc flexibilitatea, forța și controlul corporal.',
    features: [
      'Clase pentru începători și avansați',
      'Echipament inclus (covorașe, benzi elastice)',
      'Grupuri mici pentru atenție personalizată',
      'Durată: 60 minute',
    ],
    color: 'from-pink-soft to-pink-pastel',
    icon: FaSpinner,
  },
  {
    title: 'Pilates Reformer',
    description: 'Antrenament intensiv pe echipament specializat Reformer. Ideal pentru cei care doresc să lucreze mai profund asupra forței și controlului muscular.',
    features: [
      'Echipament Reformer premium',
      'Antrenament intensiv și precis',
      'Clase pentru toate nivelurile',
      'Durată: 60 minute',
    ],
    color: 'from-orange-light to-orange-accent',
    icon: FaDumbbell,
  },
  {
    title: 'Pilates Private',
    description: 'Sesiuni one-on-one complet personalizate. Program adaptat nevoilor tale specifice, perfect pentru rezolvarea problemelor specifice sau progres rapid.',
    features: [
      'Atenție 100% personalizată',
      'Program adaptat nevoilor tale',
      'Flexibilitate în programare',
      'Durată: 60 minute',
    ],
    color: 'from-cream-dark to-cream',
    icon: FaUser,
  },
  {
    title: 'Pilates Duo',
    description: 'Sesiuni pentru două persoane - perfect pentru antrenament împreună cu un prieten sau partener. Combinație ideală între personalizare și motivație.',
    features: [
      'Sesiuni pentru 2 persoane',
      'Preț avantajos',
      'Antrenament motivant',
      'Durată: 60 minute',
    ],
    color: 'from-pink-pastel to-orange-light',
    icon: FaUsers,
  },
  {
    title: 'Pilates Prenatal',
    description: 'Clase specializate pentru femeile însărcinate. Exerciții adaptate pentru a susține sănătatea și confortul în timpul sarcinii.',
    features: [
      'Program specializat pentru gravide',
      'Exerciții sigure și adaptate',
      'Antrenori certificați prenatal',
      'Durată: 60 minute',
    ],
    color: 'from-cream to-pink-soft',
    icon: FaHeart,
  },
  {
    title: 'Pilates Postnatal',
    description: 'Program de recuperare și întărire după naștere. Ajută la refacerea forței musculare și a tonusului, într-un mod sigur și progresiv.',
    features: [
      'Recuperare după naștere',
      'Refacerea forței musculare',
      'Program progresiv și sigur',
      'Durată: 60 minute',
    ],
    color: 'from-orange-light to-pink-pastel',
    icon: FaTree,
  },
]

export default function Servicii() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
    })
  }, [])

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-container bg-gradient-to-br from-pink-pastel via-cream to-white">
        <div className="max-w-4xl mx-auto text-center" data-aos="fade-up">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-display font-bold text-gray-800 mb-6"
          >
            Serviciile <span className="gradient-text">noastre</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Oferim o gamă variată de clase de pilates adaptate nevoilor tale, de la începători la avansați, într-un mediu premium și profesional.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-container bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              whileHover={{ y: -10 }}
              className="card-premium group overflow-hidden"
            >
              <div className={`relative h-64 overflow-hidden bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 left-0 w-32 h-32 bg-white/30 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 right-0 w-40 h-40 bg-white/30 rounded-full blur-3xl"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white/20 rounded-full blur-2xl"></div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.5 }}
                  className="relative z-10"
                >
                  <service.icon className="text-7xl text-orange-accent opacity-70 group-hover:opacity-100 transition-opacity" />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <FaCheck className="text-orange-accent mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/program">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-secondary w-full text-sm"
                  >
                    Programează-te
                    <FaArrowRight className="inline ml-2" />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container bg-gradient-to-b from-white to-cream">
        <div className="max-w-4xl mx-auto text-center" data-aos="fade-up">
          <h2 className="text-4xl font-display font-bold text-gray-800 mb-6">
            Nu ești sigur ce serviciu ți se potrivește?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Contactează-ne pentru o consultație gratuită și îți vom recomanda programul perfect pentru tine.
          </p>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Contactează-ne
            </motion.button>
          </Link>
        </div>
      </section>
    </div>
  )
}

