'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FaHome, FaArrowLeft } from 'react-icons/fa'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-pastel via-cream to-white pt-20">
      <div className="text-center max-w-2xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-9xl font-display font-bold gradient-text mb-4">404</h1>
          <h2 className="text-4xl font-display font-bold text-gray-800 mb-6">
            Pagina nu a fost găsită
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Ne pare rău, pagina pe care o cauți nu există sau a fost mutată.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center space-x-2"
              >
                <FaHome />
                <span>Înapoi acasă</span>
              </motion.button>
            </Link>
            <button
              onClick={() => window.history.back()}
              className="btn-secondary flex items-center justify-center space-x-2"
            >
              <FaArrowLeft />
              <span>Pagina anterioară</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

