'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { FaCalendarAlt, FaClock, FaUser, FaPhone, FaEnvelope } from 'react-icons/fa'
import BookingForm from '@/components/BookingForm'

const schedule = [
  { day: 'Luni', classes: ['Pilates Mat - 09:00', 'Pilates Reformer - 18:00', 'Pilates Mat - 19:30'] },
  { day: 'Marți', classes: ['Pilates Mat - 09:00', 'Pilates Duo - 18:00', 'Pilates Reformer - 19:30'] },
  { day: 'Miercuri', classes: ['Pilates Mat - 09:00', 'Pilates Mat - 18:00', 'Pilates Reformer - 19:30'] },
  { day: 'Joi', classes: ['Pilates Mat - 09:00', 'Pilates Duo - 18:00', 'Pilates Mat - 19:30'] },
  { day: 'Vineri', classes: ['Pilates Mat - 09:00', 'Pilates Reformer - 18:00', 'Pilates Mat - 19:30'] },
  { day: 'Sâmbătă', classes: ['Pilates Mat - 10:00', 'Pilates Reformer - 11:30'] },
  { day: 'Duminică', classes: ['Pilates Mat - 10:00'] },
]

export default function Program() {
  const [showForm, setShowForm] = useState(false)
  const [selectedClass, setSelectedClass] = useState<string | null>(null)

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
    })
  }, [])

  const handleBookClass = (className: string) => {
    setSelectedClass(className)
    setShowForm(true)
  }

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
            Programul <span className="gradient-text">nostru</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Vezi programul săptămânal al claselor și rezervă locul tău la antrenamentul preferat.
          </motion.p>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="section-container bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {schedule.map((day, index) => (
              <motion.div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 50}
                className="card-premium p-6"
              >
                <h3 className="text-lg font-display font-bold text-gray-800 mb-4 text-center">
                  {day.day}
                </h3>
                <div className="space-y-3">
                  {day.classes.map((cls, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleBookClass(cls)}
                      className="w-full text-left p-3 bg-pink-pastel hover:bg-orange-light rounded-lg transition-colors text-sm font-medium text-gray-700 hover:text-gray-800"
                    >
                      {cls}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-pink-pastel to-orange-light rounded-2xl p-8 text-center" data-aos="fade-up">
            <FaCalendarAlt className="text-4xl text-orange-accent mx-auto mb-4" />
            <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">
              Programează-te acum
            </h3>
            <p className="text-gray-700 mb-6">
              Completează formularul de mai jos sau sună-ne direct pentru a rezerva locul tău.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowForm(true)}
                className="btn-primary"
              >
                Rezervă online
              </motion.button>
              <a href="tel:0747452837">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary flex items-center justify-center space-x-2"
                >
                  <FaPhone />
                  <span>Sună: 0747 452 837</span>
                </motion.button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Modal */}
      {showForm && (
        <BookingForm
          selectedClass={selectedClass}
          onClose={() => {
            setShowForm(false)
            setSelectedClass(null)
          }}
        />
      )}

      {/* Info Section */}
      <section className="section-container bg-gradient-to-b from-white to-cream">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: FaClock,
                title: 'Durata claselor',
                text: 'Toate clasele durează 60 de minute și includ timp pentru întâmpinare și pregătire.',
              },
              {
                icon: FaUser,
                title: 'Grupuri mici',
                text: 'Clasele noastre sunt limitate pentru a asigura atenție personalizată fiecărui participant.',
              },
              {
                icon: FaEnvelope,
                title: 'Confirmare',
                text: 'Vei primi confirmarea rezervării prin email sau SMS în cel mult 24 de ore.',
              },
            ].map((info, index) => (
              <motion.div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="text-center"
              >
                <info.icon className="text-4xl text-orange-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {info.title}
                </h3>
                <p className="text-gray-600">
                  {info.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

