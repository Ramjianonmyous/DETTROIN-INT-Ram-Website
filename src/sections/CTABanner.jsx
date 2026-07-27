import React from 'react'
import { Link } from 'react-router-dom'
import AnimationWrapper from '../components/common/AnimationWrapper'

const CTABanner = () => {
  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden text-white">
      <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6 relative z-10">
        <AnimationWrapper animation="scaleIn">
          <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-amber-700 via-amber-600 to-gold-500 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center lg:text-left">
              <span className="inline-block px-3 py-1 bg-white/20 text-white rounded-full text-xs font-bold uppercase tracking-wider">
                Session 2026 - 2027
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display">
                Ready to Join Excellence International School?
              </h2>
              <p className="text-amber-100 text-sm sm:text-base max-w-xl font-light">
                Enroll your child today to give them the foundation for academic mastery, sports achievement, and life leadership.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto shrink-0">
              <Link
                to="/admissions#contact"
                onClick={(e) => {
                  const el = document.getElementById('contact')
                  if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }) }
                }}
                className="px-8 py-4 bg-white text-gray-900 font-bold rounded-2xl shadow-lg hover:bg-amber-50 transition-all text-center"
              >
                Apply Online
              </Link>
              <Link
                to="/contact#contact"
                onClick={(e) => {
                  const el = document.getElementById('contact')
                  if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }) }
                }}
                className="px-8 py-4 bg-amber-950/60 hover:bg-amber-950 text-white font-bold rounded-2xl border border-white/20 transition-all text-center"
              >
                Book Campus Visit
              </Link>
            </div>
          </div>
        </AnimationWrapper>
      </div>
    </section>
  )
}

export default CTABanner
