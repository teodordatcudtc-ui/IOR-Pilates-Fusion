'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FaInstagram, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-pink-pastel to-white border-t border-pink-soft">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-display font-bold gradient-text mb-4">
              IOR Pilates Fusion
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Studio premium de pilates în Popești-Leordeni, dedicat transformării tale prin mișcare elegantă și antrenament profesional.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Link-uri rapide</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-600 hover:text-orange-accent transition-colors">
                  Acasă
                </Link>
              </li>
              <li>
                <Link href="/despre-noi" className="text-gray-600 hover:text-orange-accent transition-colors">
                  Despre noi
                </Link>
              </li>
              <li>
                <Link href="/servicii" className="text-gray-600 hover:text-orange-accent transition-colors">
                  Servicii
                </Link>
              </li>
              <li>
                <Link href="/program" className="text-gray-600 hover:text-orange-accent transition-colors">
                  Program
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-orange-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Contact</h4>
            <div className="space-y-3">
              <a
                href="tel:0747452837"
                className="flex items-center space-x-3 text-gray-600 hover:text-orange-accent transition-colors group"
              >
                <FaPhone className="text-orange-accent group-hover:scale-110 transition-transform" />
                <span>0747 452 837</span>
              </a>
              <div className="flex items-start space-x-3 text-gray-600">
                <FaMapMarkerAlt className="text-orange-accent mt-1 flex-shrink-0" />
                <span>Drumul Fermei 123<br />Popești-Leordeni 077160</span>
              </div>
              <a
                href="https://www.instagram.com/iorpilatesfusion/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-600 hover:text-orange-accent transition-colors group"
              >
                <FaInstagram className="text-orange-accent group-hover:scale-110 transition-transform" />
                <span>@iorpilatesfusion</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-pink-soft pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-600 text-sm">
              © {currentYear} IOR Pilates Fusion. Toate drepturile rezervate.
            </p>
            <div className="flex space-x-6 text-sm text-gray-600">
              <Link href="/" className="hover:text-orange-accent transition-colors">
                Politica de confidențialitate
              </Link>
              <Link href="/" className="hover:text-orange-accent transition-colors">
                Termeni și condiții
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

