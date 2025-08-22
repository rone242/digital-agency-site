'use client';
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { Play, ChevronRight } from 'lucide-react';
import Link from 'next/link';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

/**
 * Hero component with Swiper.js slider
 * Features: Full-width slider, background images, headlines, CTAs, autoplay
 */
const Hero = () => {
  const swiperRef = useRef(null);

  // Hero slides data
  const heroSlides = [
    {
      id: 1,
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      title: 'Transform Your Digital Presence',
      subtitle: 'We create stunning websites and digital experiences that drive results',
      description: 'Partner with us to build innovative solutions that elevate your brand and engage your audience.',
      ctaPrimary: { text: 'Get Started', href: '/contact' },
      ctaSecondary: { text: 'View Our Work', href: '/portfolio' },
    },
    {
      id: 2,
      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      title: 'Design That Converts',
      subtitle: 'Beautiful interfaces that turn visitors into customers',
      description: 'Our design-first approach ensures every pixel serves a purpose in your business growth.',
      ctaPrimary: { text: 'Start Project', href: '/contact' },
      ctaSecondary: { text: 'Our Services', href: '/services' },
    },
    {
      id: 3,
      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      title: 'Development Excellence',
      subtitle: 'Cutting-edge technology meets creative innovation',
      description: 'We build fast, scalable, and secure applications using the latest technologies.',
      ctaPrimary: { text: 'Learn More', href: '/about' },
      ctaSecondary: { text: 'Case Studies', href: '/portfolio' },
    },
  ];

  // Animation variants
  const slideVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative h-screen overflow-hidden">
      <Swiper
        ref={swiperRef}
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        spaceBetween={0}
        slidesPerView={1}
        navigation={{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }}
        pagination={{
          el: '.swiper-pagination-custom',
          clickable: true,
          bulletClass: 'swiper-pagination-bullet-custom',
          bulletActiveClass: 'swiper-pagination-bullet-active-custom',
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        effect="fade"
        fadeEffect={{
          crossFade: true,
        }}
        loop={true}
        className="h-full"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="relative h-full flex items-center justify-center"
              style={{
                background: slide.background,
              }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20"></div>
              
              {/* Content */}
              <div className="relative z-10 container-custom text-center text-white">
                <motion.div
                  variants={slideVariants}
                  initial="hidden"
                  animate="visible"
                  className="max-w-4xl mx-auto"
                >
                  {/* Subtitle */}
                  <motion.p
                    variants={itemVariants}
                    className="text-lg md:text-xl font-medium mb-4 opacity-90"
                  >
                    {slide.subtitle}
                  </motion.p>

                  {/* Main Title */}
                  <motion.h1
                    variants={itemVariants}
                    className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
                  >
                    {slide.title}
                  </motion.h1>

                  {/* Description */}
                  <motion.p
                    variants={itemVariants}
                    className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed"
                  >
                    {slide.description}
                  </motion.p>

                  {/* CTA Buttons */}
                  <motion.div
                    variants={itemVariants}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                  >
                    <Link
                      href={slide.ctaPrimary.href}
                      className="btn-primary bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
                    >
                      {slide.ctaPrimary.text}
                      <ChevronRight className="w-5 h-5 ml-2" />
                    </Link>
                    
                    <Link
                      href={slide.ctaSecondary.href}
                      className="btn-secondary border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 flex items-center"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      {slide.ctaSecondary.text}
                    </Link>
                  </motion.div>
                </motion.div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation */}
      <div className="swiper-button-prev-custom absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-all duration-300 group">
        <ChevronRight className="w-6 h-6 text-white rotate-180 group-hover:scale-110 transition-transform" />
      </div>
      
      <div className="swiper-button-next-custom absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-all duration-300 group">
        <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      </div>

      {/* Custom Pagination */}
      <div className="swiper-pagination-custom absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3"></div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 hidden md:block"
      >
        <div className="flex flex-col items-center text-white/80">
          <span className="text-sm mb-2">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
          >
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;