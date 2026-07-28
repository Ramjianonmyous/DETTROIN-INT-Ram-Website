import React from 'react'
import { Link } from 'react-router-dom'
import AnimationWrapper from '../components/common/AnimationWrapper'

const WhyChooseUs = () => {
  const leftFeatures = [
    {
      icon: 'fa-lightbulb',
      title: 'Skill-Based Learning',
      desc: 'Encourages students to think creatively and logically, applying classroom knowledge to real-world problem solving.'
    },
    {
      icon: 'fa-hands-helping',
      title: 'Community & Empathy',
      desc: 'Fosters social responsibility, awareness, and deep empathy through active local community engagement.'
    },
    {
      icon: 'fa-brain',
      title: 'Experiential Learning',
      desc: 'Connects theoretical concepts with hands-on practical experiences for deeper student engagement and retention.'
    }
  ]

  const rightFeatures = [
    {
      icon: 'fa-microchip',
      title: 'STREAM Innovation',
      desc: 'Integrates Science, Technology, Reading, Engineering, Arts, and Math to build future-ready analytical skills.'
    },
    {
      icon: 'fa-palette',
      title: 'Creative & Performing Arts',
      desc: 'Nurtures artistic expression, music, dance, and drama to cultivate imagination and emotional intelligence.'
    },
    {
      icon: 'fa-trophy',
      title: 'Physical & Athletics Program',
      desc: 'Develops physical strength, leadership, teamwork, and healthy lifestyle habits through structured sports programs.'
    }
  ]

  return (
    <section className="py-24 sm:py-32 bg-white relative overflow-hidden border-b border-gray-100" id="why-choose-us">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-50/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <AnimationWrapper>
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
            <span className="inline-block px-4 py-1.5 bg-gold-100 border border-gold-300 text-gold-800 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 shadow-sm">
              Excellence Advantage
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display text-gray-900 tracking-tight mb-4">
              Why choose <span className="gradient-gold italic font-serif">us?</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Discover our unique educational foundation, world-class infrastructure, and holistic student development programs.
            </p>
          </div>
        </AnimationWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          <div className="lg:col-span-4 space-y-6 sm:space-y-8">
            {leftFeatures.map((item, idx) => (
              <AnimationWrapper key={idx} animation="slideInLeft" delay={idx * 0.1}>
                <div className="bg-gradient-to-br from-amber-50/80 via-white to-gold-50/60 p-5 sm:p-6 rounded-2xl border border-gold-200/80 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col items-center text-center lg:items-end lg:text-right">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400 to-amber-500 text-gray-900 font-bold flex items-center justify-center text-xl mb-4 shadow-sm group-hover:scale-110 transition-transform">
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold font-display text-gray-900 mb-2 group-hover:text-gold-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed max-w-sm">
                    {item.desc}
                  </p>
                </div>
              </AnimationWrapper>
            ))}
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center py-4">
            <AnimationWrapper animation="scaleIn" delay={0.2}>
              <div className="relative w-full max-w-xs sm:max-w-sm mx-auto group">
                <div className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-3xl bg-gold-200/90 -z-10 group-hover:translate-x-5 group-hover:translate-y-5 transition-transform duration-500 shadow-lg" />

                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-900 aspect-[4/5] flex flex-col justify-center items-center p-6 text-center">
                  <img 
                    src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80" 
                    alt="School Campus" 
                    className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/40 to-transparent" />
                  
                  <div className="relative z-10 p-6 bg-white/95 backdrop-blur-md rounded-2xl border border-gold-200/80 shadow-2xl flex flex-col items-center max-w-[230px]">
                    <img 
                      src="/images/brand/logo.png" 
                      alt="Excellence International School Logo" 
                      className="h-20 w-auto object-contain mb-3 drop-shadow-md" 
                    />
                    <h4 className="text-base font-bold font-display text-gray-900 leading-tight">
                      Excellence International School
                    </h4>
                    <p className="text-[10px] font-extrabold text-gold-700 uppercase tracking-widest mt-1">
                      CBSE Affiliated
                    </p>
                  </div>
                </div>

              </div>
            </AnimationWrapper>

            <AnimationWrapper animation="fadeInUp" delay={0.4}>
              <div className="mt-8 sm:mt-10 text-center">
                <Link
                  to="/admissions#contact"
                  onClick={(e) => {
                    const el = document.getElementById('contact')
                    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }) }
                  }}
                  className="inline-flex items-center justify-center px-8 py-4 bg-gold-500 hover:bg-gold-400 text-gray-900 font-bold rounded-2xl shadow-xl shadow-gold-500/30 transition-all hover:scale-105 gap-2"
                >
                  <span>Apply For Admission</span>
                  <i className="fas fa-arrow-right text-xs"></i>
                </Link>
              </div>
            </AnimationWrapper>
          </div>

          <div className="lg:col-span-4 space-y-6 sm:space-y-8">
            {rightFeatures.map((item, idx) => (
              <AnimationWrapper key={idx} animation="slideInRight" delay={idx * 0.1}>
                <div className="bg-gradient-to-br from-amber-50/80 via-white to-gold-50/60 p-5 sm:p-6 rounded-2xl border border-gold-200/80 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col items-center text-center lg:items-start lg:text-left">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400 to-amber-500 text-gray-900 font-bold flex items-center justify-center text-xl mb-4 shadow-sm group-hover:scale-110 transition-transform">
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold font-display text-gray-900 mb-2 group-hover:text-gold-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed max-w-sm">
                    {item.desc}
                  </p>
                </div>
              </AnimationWrapper>
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs