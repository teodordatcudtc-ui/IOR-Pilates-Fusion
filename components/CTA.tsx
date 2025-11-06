'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaPhone, FaCalendarAlt } from 'react-icons/fa'

export default function CTA() {
  return (
    <section className="section-container bg-gradient-to-r from-orange-accent to-orange-dark text-white">
      <div className="max-w-4xl mx-auto text-center" data-aos="fade-up">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-display font-bold mb-6"
        >
          Gata să începi transformarea?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl mb-10 opacity-90"
        >
          Programează-te acum pentru prima ta ședință și descoperă diferența IOR Pilates Fusion
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href="/program">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-orange-accent px-10 py-5 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center space-x-2"
            >
              <FaCalendarAlt />
              <span>Programează-te online</span>
            </motion.button>
          </Link>
          <a href="tel:0747452837">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-full font-semibold text-lg hover:bg-white hover:text-orange-accent transition-all flex items-center space-x-2"
            >
              <FaPhone />
              <span>Sună acum</span>
            </motion.button>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

