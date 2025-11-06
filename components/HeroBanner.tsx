'use client'

import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { gsap } from 'gsap'

export default function HeroBanner() {
  const bannerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  useEffect(() => {
    // Set initial visibility to ensure content is visible
    if (bannerRef.current) {
      const heroContent = bannerRef.current.querySelector('.hero-content') as HTMLElement
      if (heroContent) {
        heroContent.style.opacity = '1'
        heroContent.style.transform = 'translateY(0)'
      }
    }
  }, [])

  return (
    <section
      ref={bannerRef}
      className="relative h-[85vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Blur */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
        <div className="absolute inset-0 bg-gradient-to-br from-pink-pastel/70 via-cream/60 to-white/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="hero-content opacity-100">
          <motion.h1
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-4 md:mb-6 drop-shadow-2xl leading-tight"
            style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.5), 0 0 20px rgba(0,0,0,0.3)' }}
          >
            Transformă-te prin{' '}
            <span className="text-orange-accent block mt-1 md:mt-2 drop-shadow-lg" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.5)' }}>Pilates</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white mb-6 md:mb-10 max-w-3xl mx-auto leading-relaxed font-medium px-2"
            style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.6), 0 0 15px rgba(0,0,0,0.4)' }}
          >
            Studio premium de pilates în <span className="font-semibold text-orange-accent">Popești-Leordeni</span>.
            <br className="hidden sm:block" />
            <span className="text-white/95">Antrenament profesional • Mediu elegant • Rezultate remarcabile</span>
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-row gap-2 sm:gap-3 md:gap-4 justify-center items-stretch px-4 mb-8 md:mb-12"
          >
            <Link href="/program" className="flex-1 sm:flex-none max-w-[200px] sm:max-w-none">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-10 h-12 sm:h-14 md:h-16 w-full flex items-center justify-center"
              >
                Programează-te acum
              </motion.button>
            </Link>
            <Link href="/despre-noi" className="flex-1 sm:flex-none max-w-[200px] sm:max-w-none">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-10 h-12 sm:h-14 md:h-16 w-full flex items-center justify-center"
              >
                Află mai mult
              </motion.button>
            </Link>
          </motion.div>
          
          {/* Interesting Elements Below Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 md:gap-12 px-4"
          >
            <div className="flex items-center gap-2 text-white/90">
              <div className="w-2 h-2 bg-orange-accent rounded-full animate-pulse"></div>
              <span className="text-sm sm:text-base font-medium">50+ Clienți mulțumiți</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-white/90">
              <div className="w-2 h-2 bg-orange-accent rounded-full animate-pulse"></div>
              <span className="text-sm sm:text-base font-medium">5.0 Rating</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <div className="w-2 h-2 bg-orange-accent rounded-full animate-pulse"></div>
              <span className="text-sm sm:text-base font-medium">Antrenori certificați</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-orange-accent rounded-full flex justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-orange-accent rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

