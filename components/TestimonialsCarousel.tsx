'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { motion } from 'framer-motion'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'

const testimonials = [
  {
    name: 'Maria P.',
    role: 'Client de 2 ani',
    text: 'IOR Pilates Fusion a schimbat complet perspectiva mea asupra antrenamentului. Antrenorii sunt excepționali, iar atmosfera este perfectă pentru relaxare și transformare.',
    rating: 5,
  },
  {
    name: 'Ana M.',
    role: 'Client de 1 an',
    text: 'Studio-ul este elegant și modern, iar clasele sunt profesionale. Am observat rezultate remarcabile în doar câteva luni. Recomand cu căldură!',
    rating: 5,
  },
  {
    name: 'Elena D.',
    role: 'Client de 6 luni',
    text: 'Cea mai bună investiție în sănătatea mea! Antrenamentele sunt variate, antrenorii atenți la detalii, iar rezultatele vorbesc de la sine.',
    rating: 5,
  },
  {
    name: 'Ioana S.',
    role: 'Client de 1 an',
    text: 'Mediul este rafinat și confortabil, perfect pentru a te concentra pe antrenament. Clasele sunt bine structurate și adaptate nivelului fiecăruia.',
    rating: 5,
  },
]

export default function TestimonialsCarousel() {
  return (
    <div className="max-w-5xl mx-auto" data-aos="fade-up">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          768: {
            slidesPerView: 2,
          },
        }}
        className="testimonials-swiper"
      >
        {testimonials.map((testimonial, index) => (
          <SwiperSlide key={index}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card-premium p-8 h-full bg-white"
            >
              <FaQuoteLeft className="text-orange-accent text-3xl mb-4" />
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-orange-accent" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div>
                <p className="font-semibold text-gray-800">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .testimonials-swiper .swiper-button-next,
        .testimonials-swiper .swiper-button-prev {
          color: #FF8C69;
        }
        .testimonials-swiper .swiper-pagination-bullet-active {
          background: #FF8C69;
        }
      `}</style>
    </div>
  )
}

