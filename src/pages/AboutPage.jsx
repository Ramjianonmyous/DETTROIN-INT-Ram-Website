import React from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/layout/PageHeader'
import About from '../sections/About'
import Values from '../sections/Values'
import Statistics from '../sections/Statistics'
import AnimationWrapper from '../components/common/AnimationWrapper'

const AboutPage = () => {
  const cardLightGoldBg = "bg-gradient-to-br from-amber-100/90 via-gold-100/60 to-amber-50/40 text-gray-900 border border-gold-200/90 shadow-lg hover:shadow-xl transition-all"

  return (
    <div className="pt-20 bg-gray-50/50">
      
      {/* Light Golden Page Header */}
      <PageHeader
        title="About Excellence International School"
        subtitle="Nurturing young minds in Aligarh through academic excellence, moral values, modern education, and holistic development."
        badge="Our Legacy & Vision"
      />

      {/* Main Overview & Founder Heritage */}
      <About />

      {/* OUR VISION & OUR MISSION */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6">
          
          <AnimationWrapper>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="inline-block px-4 py-1.5 bg-gold-200/80 text-gold-900 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                Guiding Principles
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900">
                Our Vision & Mission
              </h2>
            </div>
          </AnimationWrapper>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            
            {/* OUR VISION */}
            <AnimationWrapper delay={0.1}>
              <div className={`${cardLightGoldBg} p-8 sm:p-10 rounded-3xl h-full flex flex-col justify-between`}>
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-400 to-amber-500 text-gray-900 font-bold flex items-center justify-center text-2xl mb-6 shadow-md shadow-gold-500/20">
                    <i className="fas fa-eye"></i>
                  </div>
                  
                  <h3 className="text-2xl font-bold font-display text-gray-900 mb-4">
                    Our Vision
                  </h3>

                  <p className="text-gray-800 leading-relaxed mb-6 font-medium">
                    Our vision is to be one of the most respected educational institutions in Aligarh, delivering quality education that shapes academic excellence, leadership abilities, and strong moral values.
                  </p>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-gold-900 mb-3">
                    We aim to develop individuals who:
                  </h4>

                  <ul className="space-y-3 text-gray-800 text-sm font-medium">
                    <li className="flex items-center gap-3">
                      <i className="fas fa-check-circle text-gold-700 shrink-0"></i>
                      <span>Think independently</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <i className="fas fa-check-circle text-gold-700 shrink-0"></i>
                      <span>Act responsibly</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <i className="fas fa-check-circle text-gold-700 shrink-0"></i>
                      <span>Respect values and discipline</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <i className="fas fa-check-circle text-gold-700 shrink-0"></i>
                      <span>Contribute positively to society</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <i className="fas fa-check-circle text-gold-700 shrink-0"></i>
                      <span>Excel in academics and life</span>
                    </li>
                  </ul>
                </div>
              </div>
            </AnimationWrapper>

            {/* OUR MISSION */}
            <AnimationWrapper delay={0.2}>
              <div className={`${cardLightGoldBg} p-8 sm:p-10 rounded-3xl h-full flex flex-col justify-between`}>
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-600 to-amber-800 text-white font-bold flex items-center justify-center text-2xl mb-6 shadow-md shadow-amber-700/20">
                    <i className="fas fa-bullseye"></i>
                  </div>
                  
                  <h3 className="text-2xl font-bold font-display text-gray-900 mb-4">
                    Our Mission
                  </h3>

                  <p className="text-gray-800 leading-relaxed mb-6 font-medium">
                    Our mission is to empower every child with comprehensive learning, modern tools, and character building to achieve their fullest potential.
                  </p>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-gold-900 mb-3">
                    Our mission is to provide:
                  </h4>

                  <ul className="space-y-3 text-gray-800 text-sm font-medium">
                    <li className="flex items-center gap-3">
                      <i className="fas fa-star text-gold-700 shrink-0"></i>
                      <span>High academic standards</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <i className="fas fa-star text-gold-700 shrink-0"></i>
                      <span>Value-based education</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <i className="fas fa-star text-gold-700 shrink-0"></i>
                      <span>A modern learning environment</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <i className="fas fa-star text-gold-700 shrink-0"></i>
                      <span>Skill development opportunities</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <i className="fas fa-star text-gold-700 shrink-0"></i>
                      <span>A safe and disciplined campus</span>
                    </li>
                  </ul>
                </div>
              </div>
            </AnimationWrapper>

          </div>
        </div>
      </section>

      {/* ACADEMIC EXCELLENCE & HOLISTIC DEVELOPMENT */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* Academic Excellence Card */}
            <AnimationWrapper delay={0.1}>
              <div className={`${cardLightGoldBg} p-8 sm:p-10 rounded-3xl h-full flex flex-col justify-between`}>
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-400 to-amber-500 text-gray-900 flex items-center justify-center text-xl shrink-0 font-bold shadow-md">
                      <i className="fas fa-graduation-cap"></i>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold font-display text-gray-900">Academic Excellence</h3>
                      <p className="text-xs text-gold-900 font-extrabold uppercase tracking-wider">Concept Clarity & Strong Foundation</p>
                    </div>
                  </div>

                  <p className="text-gray-800 text-sm leading-relaxed mb-6 font-medium">
                    Excellence International School follows a structured academic system that focuses on concept clarity and strong learning foundations.
                  </p>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-gold-900 mb-4">Our academic approach includes:</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Well-planned syllabus coverage',
                      'Regular assessments and evaluations',
                      'Concept-based teaching methods',
                      'Practical and activity-based learning',
                      'Continuous performance monitoring'
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-white/80 border border-gold-200 text-xs font-bold text-gray-900 shadow-sm">
                        <i className="fas fa-check-circle text-gold-700 shrink-0"></i>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimationWrapper>

            {/* Holistic Development Card */}
            <AnimationWrapper delay={0.2}>
              <div className={`${cardLightGoldBg} p-8 sm:p-10 rounded-3xl h-full flex flex-col justify-between`}>
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-600 to-amber-800 text-white flex items-center justify-center text-xl shrink-0 font-bold shadow-md">
                      <i className="fas fa-icons"></i>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold font-display text-gray-900">Holistic Development</h3>
                      <p className="text-xs text-gold-900 font-extrabold uppercase tracking-wider">Beyond Classroom Learning</p>
                    </div>
                  </div>

                  <p className="text-gray-800 text-sm leading-relaxed mb-6 font-medium">
                    Education at Excellence International School goes beyond classroom learning. The school believes in the complete development of every child.
                  </p>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-gold-900 mb-4">Holistic development includes:</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Sports and physical education',
                      'Cultural programs and competitions',
                      'Music, dance, and creative arts',
                      'Leadership and personality development',
                      'Public speaking and communication skills'
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-white/80 border border-gold-200 text-xs font-bold text-gray-900 shadow-sm">
                        <i className="fas fa-medal text-gold-700 shrink-0"></i>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimationWrapper>

          </div>
        </div>
      </section>

      {/* MODERN INFRASTRUCTURE & FACULTY SHOWCASE WITH REAL SCHOOL PHOTOS */}
      <section className="py-20 bg-white border-t border-amber-100">
        <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6">
          
          <AnimationWrapper>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-900 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                World-Class Campus
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-gray-900">
                Modern Facilities & Dedicated Faculty
              </h2>
            </div>
          </AnimationWrapper>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Campus Photo Collage Showcase */}
            <div className="lg:col-span-6">
              <AnimationWrapper delay={0.1}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="h-56 rounded-2xl overflow-hidden shadow-lg border-2 border-white relative group">
                      <img src="/galleryphotos/photo17.png" alt="STEM Lego Room" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute bottom-2 left-2 bg-gray-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-white">STEM & Lego Lab</div>
                    </div>
                    <div className="h-44 rounded-2xl overflow-hidden shadow-lg border-2 border-white relative group">
                      <img src="/galleryphotos/photo9.png" alt="Science Lab" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute bottom-2 left-2 bg-gray-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-white">Robotics & Science Fair</div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-6">
                    <div className="h-44 rounded-2xl overflow-hidden shadow-lg border-2 border-white relative group">
                      <img src="/galleryphotos/photo12.png" alt="Smart Classrooms" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute bottom-2 left-2 bg-gray-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-white">Interactive Smart Class</div>
                    </div>
                    <div className="h-56 rounded-2xl overflow-hidden shadow-lg border-2 border-white relative group">
                      <img src="/galleryphotos/photo1.png" alt="Playground Activity" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute bottom-2 left-2 bg-gray-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-white">Campus Events & Sports</div>
                    </div>
                  </div>
                </div>
              </AnimationWrapper>
            </div>

            {/* Infrastructure & Faculty Details */}
            <div className="lg:col-span-6 space-y-6">
              
              <AnimationWrapper delay={0.2}>
                <div className={`${cardLightGoldBg} p-8 rounded-3xl`}>
                  <h3 className="text-xl font-bold font-display text-gray-900 mb-4">
                    Infrastructure & Supervised Campus
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-gray-900">
                    {[
                      'Smart & interactive classrooms',
                      'Advanced Science laboratories',
                      'Modern Computer laboratory',
                      'Mathematics learning spaces',
                      'Rich Library & Resource Center',
                      'Activity & creative art rooms',
                      'CCTV Monitored Safe Campus',
                      'Secure Entry & Exit Protocols'
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-white/80 p-3 rounded-xl border border-gold-200 shadow-sm">
                        <i className="fas fa-check text-gold-700"></i>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimationWrapper>

              <AnimationWrapper delay={0.3}>
                <div className={`${cardLightGoldBg} p-8 rounded-3xl`}>
                  <h3 className="text-xl font-bold font-display text-gray-900 mb-2">
                    Experienced & Dedicated Faculty
                  </h3>
                  <p className="text-gray-800 text-xs sm:text-sm font-medium leading-relaxed">
                    Teachers play a vital role in shaping the future of students. The faculty at Excellence International School is experienced, qualified, and dedicated to student success.
                  </p>
                </div>
              </AnimationWrapper>

            </div>

          </div>
        </div>
      </section>

      {/* VALUE-BASED EDUCATION 3D FLIP CAROUSEL */}
      <Values />

      {/* KEY STATISTICS */}
      <Statistics />

      {/* OUR COMMITMENT & JOIN EIS CALL TO ACTION */}
      <section className="py-20 bg-gradient-to-br from-amber-100/90 via-gold-100/60 to-amber-50/40 text-gray-900 border-t border-gold-200/80 relative overflow-hidden">
        <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6 text-center relative z-10">
          
          <AnimationWrapper>
            <div className="max-w-4xl mx-auto">
              <span className="inline-block px-4 py-1.5 bg-gold-200/90 text-gold-900 border border-gold-300 rounded-full text-xs font-extrabold uppercase tracking-wider mb-4 shadow-sm">
                Our Commitment to You
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-gray-900 mb-6">
                Join Excellence International School
              </h2>

              <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-8">
                Choosing the right school plays an important role in shaping a child’s future. Excellence International School in Aligarh offers the perfect balance of academics, values, discipline, and personal development. Admissions are open for multiple classes.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/admissions"
                  className="px-8 py-4 bg-gold-500 hover:bg-gold-400 text-gray-900 font-extrabold rounded-2xl shadow-lg shadow-gold-500/30 transition-all hover:scale-105"
                >
                  Apply for Admission
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-white hover:bg-gray-100 text-gray-900 font-bold rounded-2xl border border-gray-200 shadow-md transition-all hover:scale-105"
                >
                  Schedule Campus Visit
                </Link>
              </div>
            </div>
          </AnimationWrapper>

        </div>
      </section>

    </div>
  )
}

export default AboutPage
