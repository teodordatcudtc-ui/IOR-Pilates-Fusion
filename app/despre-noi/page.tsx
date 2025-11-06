'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { FaAward, FaUsers, FaHeart, FaStar } from 'react-icons/fa'

export default function DespreNoi() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
    })
  }, [])

  const stats = [
    { icon: FaUsers, number: '50+', label: 'Clienți mulțumiți' },
    { icon: FaAward, number: '3+', label: 'Luni experiență' },
    { icon: FaHeart, number: '200+', label: 'Clase realizate' },
    { icon: FaStar, number: '5.0', label: 'Rating mediu' },
  ]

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
            Despre <span className="gradient-text">noi</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            IOR Pilates Fusion este mai mult decât un studio de pilates - este un spațiu dedicat transformării tale prin mișcare elegantă, antrenament profesional și un mediu care te inspiră să fii cea mai bună versiune a ta.
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-container bg-white">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="text-center"
            >
              <stat.icon className="text-4xl text-orange-accent mx-auto mb-4" />
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: 'spring' }}
                className="text-4xl font-bold gradient-text mb-2"
              >
                {stat.number}
              </motion.div>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-container bg-gradient-to-b from-white to-cream">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              data-aos="fade-right"
              className="space-y-6"
            >
              <h2 className="text-4xl font-display font-bold text-gray-800">
                Misiunea <span className="gradient-text">noastră</span>
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Ne propunem să oferim o experiență premium de pilates care combină profesionalismul antrenorilor certificați cu un mediu elegant și confortabil. Fiecare client este unic, iar programele noastre sunt adaptate nevoilor individuale.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg">
                Credem că pilates-ul este mai mult decât un antrenament - este o călătorie către o versiune mai puternică, mai flexibilă și mai conștientă de tine.
              </p>
            </motion.div>
            <motion.div
              data-aos="fade-left"
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80)',
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-container bg-white">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-4">
            Valorile <span className="gradient-text">noastre</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              title: 'Excelență',
              description: 'Ne străduim constant să oferim cea mai bună experiență, de la echipamente premium la antrenori de top.',
            },
            {
              title: 'Pasiune',
              description: 'Iubim ceea ce facem și ne dedicăm cu entuziasm transformării fiecărui client.',
            },
            {
              title: 'Comunitate',
              description: 'Creăm un mediu prietenos și susținător unde fiecare se simte binevenit și apreciat.',
            },
          ].map((value, index) => (
            <motion.div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="card-premium p-8 text-center"
            >
              <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

