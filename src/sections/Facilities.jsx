import React from 'react'
import { Link } from 'react-router-dom'
import AnimationWrapper from '../components/common/AnimationWrapper'

const Facilities = () => {
  const items = [
    {
      number: '01',
      category: 'DIGITAL LEARNING',
      title: 'Smart Interactive Classrooms',
      desc: 'Equipped with state-of-the-art interactive smart boards, climate-controlled environments, and ergonomic seating designed to foster engaging, collaborative, and future-ready student learning experiences.',
      img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
      link: '/academics'
    },
    {
      number: '02',
      category: 'SCIENCE & INNOVATION',
      title: 'Advanced STREAM & Science Labs',
      desc: 'Cutting-edge laboratories for Physics, Chemistry, Biology, and Robotics. Students engage in hands-on research, coding, AI experiments, and scientific discovery under expert mentorship.',
      img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
      link: '/academics'
    },
    {
      number: '03',
      category: 'SPORTS & FITNESS',
      title: 'World-Class Athletic Complex',
      desc: 'Featuring FIFA-standard synthetic turf grounds, Olympic-sized swimming pools, multi-purpose indoor sports arenas, and professional coaching for holistic physical development.',
      img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
      link: '/about'
    },
    {
      number: '04',
      category: 'KNOWLEDGE CENTER',
      title: 'Digital Knowledge & Resource Library',
      desc: 'A serene, multi-story digital library housing over 25,000 physical volumes, global digital research databases, quiet reading pods, and interactive media stations.',
      img: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
      link: '/academics'
    }
  ]

  return (
    <section className="py-24 sm:py-32 bg-white text-gray-900 overflow-hidden border-b border-gray-100">
      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Header */}
        <AnimationWrapper>
          <div className="text-center max-w-3xl mx-auto mb-20 sm:mb-28">
            <span className="inline-block px-4 py-1.5 bg-gold-100 border border-gold-300 text-gold-800 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 shadow-sm">
              Infrastructure & Campus
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display text-gray-900 tracking-tight mb-5">
              <span className="gradient-gold">World-Class</span> Facilities
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Designed to nurture intellectual curiosity, scientific innovation, athletic achievement, and artistic expression.
            </p>
          </div>
        </AnimationWrapper>

        {/* Alternating Facility Items List matching user reference image */}
        <div className="space-y-24 sm:space-y-32">
          {items.map((facility, idx) => {
            const isEven = idx % 2 === 1
            return (
              <AnimationWrapper key={facility.number} animation="fadeInUp" delay={0.1}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  
                  {/* Image Column (Slightly Smaller) */}
                  <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="relative max-w-lg lg:max-w-none mx-auto rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-gray-100 group bg-gray-900 aspect-[1.35/1]">
                      <img 
                        src={facility.img} 
                        alt={facility.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950/30 via-transparent to-transparent opacity-50 group-hover:opacity-20 transition-opacity" />
                    </div>
                  </div>

                  {/* Text Column */}
                  <div className={`lg:col-span-7 space-y-4 ${isEven ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'}`}>
                    
                    {/* Number & Category Tag */}
                    <div className="flex items-baseline gap-3">
                      <span className="text-6xl sm:text-7xl lg:text-8xl font-light font-display text-gold-500/90 leading-none tracking-tight">
                        {facility.number}
                      </span>
                      <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-gray-400 font-sans">
                        / {facility.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 font-display tracking-tight leading-tight">
                      {facility.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
                      {facility.desc}
                    </p>

                    {/* CTA Link */}
                    <div className="pt-3">
                      <Link
                        to={facility.link}
                        className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold uppercase tracking-widest text-gray-900 hover:text-gold-600 transition-colors group"
                      >
                        <span>EXPLORE FACILITY</span>
                        <i className="fas fa-caret-right text-xs text-gray-900 group-hover:text-gold-600 group-hover:translate-x-1.5 transition-all"></i>
                      </Link>
                    </div>

                  </div>

                </div>
              </AnimationWrapper>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Facilities
