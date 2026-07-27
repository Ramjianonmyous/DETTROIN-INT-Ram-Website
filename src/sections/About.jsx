import React from 'react'
import { Link } from 'react-router-dom'
import AnimationWrapper from '../components/common/AnimationWrapper'

const About = () => {
  return (
    <section className="py-20 bg-white relative overflow-hidden border-b border-gray-100">
      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Images */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <AnimationWrapper animation="slideInLeft">
              <img
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80"
                alt="Teacher mentoring students"
                className="rounded-3xl shadow-lg object-cover h-48 sm:h-52 w-full"
              />
            </AnimationWrapper>
            <AnimationWrapper animation="slideInLeft" delay={0.1}>
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80"
                alt="Classroom learning"
                className="rounded-3xl shadow-lg object-cover h-48 sm:h-52 w-full mt-6"
              />
            </AnimationWrapper>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <AnimationWrapper animation="fadeInUp">
              <span className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-semibold">
                About Excellence International School
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-gray-900 mt-4">
                Inspiring Brilliant Minds Since <span className="gradient-gold font-serif">1998</span>
              </h2>
            </AnimationWrapper>

            <AnimationWrapper animation="fadeInUp" delay={0.1}>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                Excellence International School in Aligarh is committed to nurturing young learners into confident, responsible global citizens. We balance rigorous academic standards with creative arts and sports.
              </p>
            </AnimationWrapper>

            <AnimationWrapper animation="fadeInUp" delay={0.2}>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center font-bold">✓</div>
                  <span className="text-gray-700 font-medium">CBSE Curriculum with STREAM Integration</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center font-bold">✓</div>
                  <span className="text-gray-700 font-medium">Qualified & Experienced Teaching Faculty</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center font-bold">✓</div>
                  <span className="text-gray-700 font-medium">Safe, Green & Tech-Enabled Campus</span>
                </div>
              </div>
            </AnimationWrapper>

            <AnimationWrapper animation="fadeInUp" delay={0.3}>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold-500 hover:bg-gold-400 text-gray-900 font-bold rounded-xl transition-all shadow-md shadow-gold-500/20"
              >
                Learn More About Us
                <i className="fas fa-arrow-right text-sm"></i>
              </Link>
            </AnimationWrapper>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
