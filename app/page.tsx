'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import HeroBanner from '@/components/HeroBanner'
import ServicesPreview from '@/components/ServicesPreview'
import TestimonialsCarousel from '@/components/TestimonialsCarousel'
import SpecialOffers from '@/components/SpecialOffers'
import CTA from '@/components/CTA'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { FaCertificate, FaDumbbell, FaGem } from 'react-icons/fa'

export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      offset: 100,
    })
  }, [])

  return (
    <div className="overflow-hidden">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Services Preview */}
      <ServicesPreview />

      {/* Why Choose Us */}
      <section className="section-container bg-white">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-4">
            De ce <span className="gradient-text">IOR Pilates Fusion</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transformarea ta începe aici, într-un mediu premium dedicat excelenței
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: FaCertificate,
              title: 'Antrenori Certificați',
              description: 'Echipă de profesioniști cu experiență și pasiune pentru pilates',
            },
            {
              icon: FaDumbbell,
              title: 'Echipament Premium',
              description: 'Studio modern dotat cu cele mai bune echipamente de pilates',
            },
            {
              icon: FaGem,
              title: 'Ambient Elegant',
              description: 'Spațiu rafinat și confortabil pentru o experiență completă',
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="card-premium p-8 text-center"
            >
              <div className="flex justify-center mb-4">
                <feature.icon className="text-5xl text-orange-accent" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-container bg-gradient-to-b from-cream to-pink-pastel">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-4">
            Ce spun <span className="gradient-text">clienții noștri</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Povești reale de transformare și rezultate remarcabile
          </p>
        </div>
        <TestimonialsCarousel />
      </section>

      {/* Special Offers */}
      <SpecialOffers />

      {/* Call to Action */}
      <CTA />
    </div>
  )
}

