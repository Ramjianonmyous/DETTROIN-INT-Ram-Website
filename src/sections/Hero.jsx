import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import AnimationWrapper from '../components/common/AnimationWrapper'

const Hero = () => {
  const banners = [
    { id: 1, src: '/images/banners/banner1.jpg', alt: 'Admissions Open 2026-2027 Playgroup to Class VIII' },
    { id: 2, src: '/images/banners/banner2.png', alt: 'Unleash Your Child Potential' },
    { id: 3, src: '/images/banners/banner3.png', alt: 'Excellence International School - A Happy Place' },
    { id: 4, src: '/images/banners/banner4.jpg', alt: 'We Build Creative, Confident Leaders' },
    { id: 5, src: '/images/banners/banner5.png', alt: 'Nurturing Environment Nursery to Class XII' },
  ]

  const [[page, direction], setPage] = useState([0, 1])
  const currentIndex = page

  useEffect(() => {
    const timer = setInterval(() => {
      setPage(([prevIndex]) => [(prevIndex + 1) % banners.length, 1])
    }, 4500)
    return () => clearInterval(timer)
  }, [banners.length])

  const handleNext = () => {
    setPage(([prevIndex]) => [(prevIndex + 1) % banners.length, 1])
  }

  const handlePrev = () => {
    setPage(([prevIndex]) => [(prevIndex - 1 + banners.length) % banners.length, -1])
  }

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 1.03
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (dir) => ({
      x: dir < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.97
    })
  }

  return (
    <section className="bg-white text-gray-900 pt-24 sm:pt-28 pb-8 sm:pb-12 min-h-[calc(100vh-5rem)] flex flex-col justify-center relative overflow-hidden border-b border-gray-100">
      <div className="absolute top-10 left-10 w-96 h-96 bg-gold-200/30 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-100/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6 relative z-10 w-full">
        <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
          
          <div className="w-full mt-1 sm:mt-2">
            <AnimationWrapper animation="scaleIn">
              <div className="relative w-full aspect-[2.0/1] sm:aspect-[2.3/1] lg:aspect-[2.6/1] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-gold-300/80 bg-gray-900 group">
                <AnimatePresence mode="popLayout" custom={direction}>
                  <motion.img
                    key={currentIndex}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { duration: 0.85, ease: [0.32, 0.72, 0, 1] },
                      opacity: { duration: 0.65, ease: 'easeInOut' },
                      scale: { duration: 0.85, ease: [0.32, 0.72, 0, 1] }
                    }}
                    src={banners[currentIndex].src}
                    alt={banners[currentIndex].alt}
                    className="w-full h-full object-fill object-center"
                  />
                </AnimatePresence>

                <button
                  onClick={handlePrev}
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/85 hover:bg-gold-500 text-gray-900 flex items-center justify-center shadow-lg backdrop-blur-md transition-all opacity-80 group-hover:opacity-100 hover:scale-110"
                  aria-label="Previous Slide"
                >
                  <i className="fas fa-chevron-left text-sm sm:text-base"></i>
                </button>

                <button
                  onClick={handleNext}
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/85 hover:bg-gold-500 text-gray-900 flex items-center justify-center shadow-lg backdrop-blur-md transition-all opacity-80 group-hover:opacity-100 hover:scale-110"
                  aria-label="Next Slide"
                >
                  <i className="fas fa-chevron-right text-sm sm:text-base"></i>
                </button>

                <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-gray-900/60 backdrop-blur-md px-4 py-2 rounded-full shadow-md">
                  {banners.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setPage([idx, idx > currentIndex ? 1 : -1])}
                      className={`h-2 sm:h-2.5 rounded-full transition-all ${
                        currentIndex === idx
                          ? 'w-6 sm:w-8 bg-gold-400'
                          : 'w-2 sm:w-2.5 bg-white/50 hover:bg-white'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

              </div>
            </AnimationWrapper>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-10 sm:pt-16 pb-8 sm:pb-12">
            
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <AnimationWrapper animation="fadeInUp">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-100 border border-gold-300 text-gold-800 text-xs sm:text-sm font-bold shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-gold-500 animate-pulse" />
                  Admissions Open for Session 2026 - 2027
                </div>
              </AnimationWrapper>

              <AnimationWrapper animation="fadeInUp" delay={0.1}>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display leading-[1.15] text-gray-900 tracking-tight">
                  Nurturing <span className="gradient-gold">Creative & Confident</span> Leaders of Tomorrow
                </h1>
              </AnimationWrapper>

              <AnimationWrapper animation="fadeInUp" delay={0.2}>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto lg:mx-0">
                  Excellence International School offers world-class CBSE education, STREAM innovation, and character building in a vibrant, caring environment.
                </p>
              </AnimationWrapper>

              <AnimationWrapper animation="fadeInUp" delay={0.3}>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                  <Link
                    to="/admissions#contact"
                    onClick={(e) => {
                      const el = document.getElementById('contact')
                      if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }) }
                    }}
                    className="w-full sm:w-auto px-8 py-4 bg-gold-500 hover:bg-gold-400 text-gray-900 font-bold rounded-2xl shadow-lg shadow-gold-500/30 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
                  >
                    Apply For Admission
                    <i className="fas fa-arrow-right text-sm"></i>
                  </Link>
                  <Link
                    to="/contact#contact"
                    onClick={(e) => {
                      const el = document.getElementById('contact')
                      if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }) }
                    }}
                    className="w-full sm:w-auto px-8 py-4 bg-gray-50 hover:bg-gray-100 text-gray-900 font-bold rounded-2xl border-2 border-gray-200 transition-all flex items-center justify-center gap-2"
                  >
                    <i className="fas fa-calendar-check text-gold-600"></i>
                    Book Campus Visit
                  </Link>
                </div>
              </AnimationWrapper>
            </div>

            <div className="lg:col-span-4">
              <AnimationWrapper animation="fadeInUp" delay={0.4}>
                <div className="space-y-3.5 bg-gradient-to-br from-amber-50/80 via-white to-gold-50/60 p-5 sm:p-6 rounded-3xl border border-gold-200/80 shadow-xl shadow-amber-900/5">
                  <div className="text-xs font-bold uppercase tracking-wider text-gold-800 mb-1 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
                    Key School Highlights
                  </div>

                  <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-white border border-gold-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-400 to-amber-500 text-gray-900 font-extrabold flex items-center justify-center text-xl shrink-0 shadow-md shadow-gold-500/20 group-hover:scale-110 transition-transform">
                      <i className="fas fa-trophy text-lg"></i>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-gray-900 text-base font-display">98% Success</span>
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-full">CBSE</span>
                      </div>
                      <div className="text-xs text-gray-500">Board Examination Results</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-white border border-gold-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 text-white font-extrabold flex items-center justify-center text-xl shrink-0 shadow-md shadow-amber-600/20 group-hover:scale-110 transition-transform">
                      <i className="fas fa-microchip text-lg"></i>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-gray-900 text-base font-display">STREAM Labs</span>
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-full">AI & Tech</span>
                      </div>
                      <div className="text-xs text-gray-500">Robotics & Coding Curriculum</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-white border border-gold-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-700 to-amber-900 text-white font-extrabold flex items-center justify-center text-xl shrink-0 shadow-md shadow-amber-800/20 group-hover:scale-110 transition-transform">
                      <i className="fas fa-award text-lg"></i>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-gray-900 text-base font-display">25+ Years</span>
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-full">Legacy</span>
                      </div>
                      <div className="text-xs text-gray-500">Trusted by 5,000+ Families</div>
                    </div>
                  </div>

                </div>
              </AnimationWrapper>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
