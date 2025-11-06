'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { FaPhone, FaMapMarkerAlt, FaInstagram, FaEnvelope, FaClock } from 'react-icons/fa'
import ContactForm from '@/components/ContactForm'

export default function Contact() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
    })
  }, [])

  const contactInfo = [
    {
      icon: FaPhone,
      title: 'Telefon',
      content: '0747 452 837',
      link: 'tel:0747452837',
      color: 'text-orange-accent',
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Adresă',
      content: 'Drumul Fermei 123, Popești-Leordeni 077160',
      link: 'https://www.google.com/maps?q=IOR+Pilates+Fusion',
      color: 'text-orange-accent',
    },
    {
      icon: FaInstagram,
      title: 'Instagram',
      content: '@iorpilatesfusion',
      link: 'https://www.instagram.com/iorpilatesfusion/',
      color: 'text-orange-accent',
    },
    {
      icon: FaClock,
      title: 'Program',
      content: 'Luni - Duminică: 09:00 - 20:00',
      link: '/program',
      color: 'text-orange-accent',
    },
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
            Contactează-<span className="gradient-text">ne</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Suntem aici pentru tine! Contactează-ne pentru întrebări, programări sau informații despre serviciile noastre.
          </motion.p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="section-container bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <motion.div
            data-aos="fade-right"
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-800 mb-6">
                Informații de contact
              </h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.link}
                    target={info.link.startsWith('http') ? '_blank' : undefined}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    whileHover={{ x: 5 }}
                    className="flex items-start space-x-4 p-4 rounded-xl hover:bg-pink-pastel transition-colors group"
                  >
                    <div className={`${info.color} text-2xl group-hover:scale-110 transition-transform`}>
                      <info.icon />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">{info.title}</h3>
                      <p className="text-gray-600">{info.content}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="mt-8" data-aos="fade-up" data-aos-delay="200">
              <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">
                Ne găsești aici
              </h3>
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1958.003577073896!2d26.183932206227215!3d44.409072638388906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1fd95289081b7%3A0x315972f71c894485!2sIOR%20Pilates%20Fusion!5e0!3m2!1sen!2sro!4v1762431720081!5m2!1sen!2sro"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                />
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            data-aos="fade-left"
            className="card-premium p-8"
          >
            <h2 className="text-3xl font-display font-bold text-gray-800 mb-6">
              Trimite un mesaj
            </h2>
            <ContactForm />
          </motion.div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="section-container bg-gradient-to-b from-white to-cream">
        <div className="max-w-4xl mx-auto text-center" data-aos="fade-up">
          <h2 className="text-3xl font-display font-bold text-gray-800 mb-4">
            Urmărește-ne pe social media
          </h2>
          <p className="text-gray-600 mb-8">
            Descoperă ultimele noutăți, sfaturi de pilates și povești de transformare pe Instagram
          </p>
          <a
            href="https://www.instagram.com/iorpilatesfusion/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-pink-500 to-orange-accent text-white px-8 py-4 rounded-full font-semibold flex items-center space-x-2 mx-auto shadow-lg hover:shadow-xl transition-all"
            >
              <FaInstagram className="text-xl" />
              <span>@iorpilatesfusion</span>
            </motion.button>
          </a>
        </div>
      </section>
    </div>
  )
}

