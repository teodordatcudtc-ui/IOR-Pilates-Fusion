'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaCheck, FaGift } from 'react-icons/fa'

const packages = [
  {
    name: 'Pachet Începător',
    price: '299',
    period: 'lună',
    features: [
      '4 clase grup pe lună',
      'Acces la toate tipurile de clase',
      'Consultatii gratuite',
      'Echipament inclus',
    ],
    popular: false,
  },
  {
    name: 'Pachet Premium',
    price: '499',
    period: 'lună',
    features: [
      '8 clase grup pe lună',
      '1 sesiune privată inclusă',
      'Acces prioritar la programări',
      'Echipament premium inclus',
      'Consultatii nelimitate',
    ],
    popular: true,
  },
  {
    name: 'Pachet VIP',
    price: '799',
    period: 'lună',
    features: [
      'Clase nelimitate',
      '2 sesiuni private pe lună',
      'Program personalizat',
      'Acces exclusiv la evenimente',
      'Echipament premium inclus',
    ],
    popular: false,
  },
]

export default function SpecialOffers() {
  return (
    <section className="section-container bg-gradient-to-b from-white to-cream">
      <div className="text-center mb-16" data-aos="fade-up">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="inline-block mb-4"
        >
          <FaGift className="text-5xl text-orange-accent" />
        </motion.div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-4">
          Pachete <span className="gradient-text">speciale</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Alege pachetul perfect pentru transformarea ta
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
        {packages.map((pkg, index) => (
          <motion.div
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            whileHover={{ y: -10, scale: 1.02 }}
            className={`card-premium relative flex flex-col overflow-visible ${
              pkg.popular ? 'ring-4 ring-orange-accent md:scale-105 md:-mt-4 min-h-[480px] md:min-h-[520px] px-8 pt-20 pb-8' : 'min-h-[450px] p-8'
            }`}
          >
            {pkg.popular && (
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-20">
                <span className="bg-gradient-to-r from-orange-accent to-orange-dark text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg whitespace-nowrap">
                  Cel mai popular
                </span>
              </div>
            )}
            <h3 className={`text-2xl font-display font-bold text-gray-800 mb-2 ${pkg.popular ? 'mt-2' : ''}`}>
              {pkg.name}
            </h3>
            <div className="mb-4">
              <span className="text-4xl font-bold gradient-text">{pkg.price}</span>
              <span className="text-gray-600"> lei/{pkg.period}</span>
            </div>
            <ul className="space-y-2 mb-6 flex-grow">
              {pkg.features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <FaCheck className="text-orange-accent mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto">
              <Link href="/program">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full ${
                    pkg.popular ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  Alege pachetul
                </motion.button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

