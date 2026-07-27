import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import AnimationWrapper from '../components/common/AnimationWrapper'

const Values = () => {
  const [flippedId, setFlippedId] = useState(null)
  const [isPaused, setIsPaused] = useState(false)
  const timerRef = useRef(null)

  const moralValues = [
    {
      id: 1,
      title: 'Honesty',
      icon: 'fa-hand-holding-heart',
      bgGradient: 'from-amber-400 to-gold-500',
      short: 'Truthfulness in words, thoughts, and actions in every sphere of life.',
      description: 'At Excellence International School, honesty forms the bedrock of character. We guide students to speak truth with courage, act with transparency, and take honest pride in authentic efforts.',
      quote: '"Honesty is the first chapter in the book of wisdom."'
    },
    {
      id: 2,
      title: 'Integrity',
      icon: 'fa-scale-balanced',
      bgGradient: 'from-gold-500 to-amber-600',
      short: 'Doing the right thing even when no one is watching.',
      description: 'Integrity is about unwavering moral principles. We empower students to uphold personal ethics, stand up for justice, and maintain consistency in actions.',
      quote: '"Integrity is doing the right thing, even when no one is looking."'
    },
    {
      id: 3,
      title: 'Respect',
      icon: 'fa-hands-holding-circle',
      bgGradient: 'from-amber-600 to-amber-800',
      short: 'Treating elders, teachers, peers, and diverse cultures with dignity.',
      description: 'Respect builds a harmonious global community. We nurture deep respect for teachers, parents, peers, environment, and diverse global traditions.',
      quote: '"Respect for ourselves guides our morals, respect for others guides our manners."'
    },
    {
      id: 4,
      title: 'Discipline',
      icon: 'fa-user-check',
      bgGradient: 'from-gold-400 to-amber-600',
      short: 'Punctuality, focus, and dedication to continuous self-improvement.',
      description: 'Discipline bridges goals and accomplishments. Through structured routines, sports, and academic focus, students learn self-control and resilience.',
      quote: '"Discipline is the refining fire by which talent becomes ability."'
    },
    {
      id: 5,
      title: 'Compassion',
      icon: 'fa-dove',
      bgGradient: 'from-amber-500 to-gold-600',
      short: 'Showing kindness, empathy, and helpfulness towards all living beings.',
      description: 'Compassion inspires heartfelt action. Our students engage in community service, buddy learning, and environmental care, developing sensitive hearts.',
      quote: '"Compassion is the quiet power that transforms lives and communities."'
    },
    {
      id: 6,
      title: 'Responsibility',
      icon: 'fa-user-shield',
      bgGradient: 'from-amber-700 to-amber-900',
      short: 'Taking full ownership of one’s choices, duties, and environment.',
      description: 'Responsibility fosters independent leadership. We encourage students to be accountable for their academic progress, personal conduct, and social duties.',
      quote: '"Responsibility is the mark of true maturity and leadership."'
    }
  ]

  // Loop 4 times for continuous marquee
  const marqueeValues = [...moralValues, ...moralValues, ...moralValues, ...moralValues]

  const handleCardClick = (id) => {
    if (timerRef.current) clearTimeout(timerRef.current)

    setFlippedId(id)
    setIsPaused(true)

    // After 3.5 seconds, flip back and resume rotating
    timerRef.current = setTimeout(() => {
      setFlippedId(null)
      setIsPaused(false)
    }, 3500)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <section className="py-20 bg-amber-50/40 relative overflow-hidden" id="values">
      
      {/* Background Soft Glow */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-gold-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6 relative z-10">
        
        {/* Section Header */}
        <AnimationWrapper>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block px-4 py-1.5 bg-gold-100 text-gold-800 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              Character & Ethics
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-gray-900 mb-4">
              <span className="gradient-gold">Value-Based</span> Education
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Excellence International School strongly believes in developing moral values along with academic excellence.
            </p>
          </div>
        </AnimationWrapper>

        {/* Marquee Container scrolling Left to Right */}
        <div className="relative w-full overflow-hidden py-4">
          <motion.div
            className="flex gap-6 w-max"
            animate={{ x: ['-50%', '0%'] }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: 115,
            }}
            style={{
              animationPlayState: isPaused ? 'paused' : 'running'
            }}
          >
            {marqueeValues.map((val, idx) => {
              const isFlipped = flippedId === val.id

              return (
                <div
                  key={`val-${idx}`}
                  className="w-[320px] sm:w-[350px] h-[280px] shrink-0 [perspective:1000px] cursor-pointer group"
                  onClick={() => handleCardClick(val.id)}
                >
                  <div
                    className={`relative h-full w-full rounded-3xl transition-all duration-700 [transform-style:preserve-3d] shadow-lg hover:shadow-2xl ${
                      isFlipped ? '[transform:rotateY(180deg)]' : ''
                    }`}
                  >
                    
                    {/* FRONT SIDE */}
                    <div className="absolute inset-0 h-full w-full rounded-3xl bg-white border border-gold-200/80 p-6 flex flex-col justify-between [backface-visibility:hidden]">
                      <div>
                        {/* Perfect Square Icon Badge */}
                        <div className={`w-12 h-12 shrink-0 aspect-square rounded-2xl bg-gradient-to-br ${val.bgGradient} text-gray-900 font-bold flex items-center justify-center text-xl mb-4 shadow-md shadow-gold-500/20 group-hover:scale-110 transition-transform`}>
                          <i className={`fas ${val.icon} ${val.id === 3 || val.id === 5 || val.id === 6 ? 'text-white' : 'text-gray-900'}`}></i>
                        </div>

                        {/* Title & Short Tagline */}
                        <h3 className="text-xl font-bold font-display text-gray-900 mb-2 group-hover:text-gold-700 transition-colors">
                          {val.title}
                        </h3>
                        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                          {val.short}
                        </p>
                      </div>

                      {/* Footer Text: Click to open */}
                      <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gold-700 group-hover:text-gold-800">
                        <span>Click to open</span>
                        <div className="flex items-center gap-1">
                          <i className="fas fa-sync-alt text-[10px] group-hover:rotate-180 transition-transform duration-500"></i>
                        </div>
                      </div>
                    </div>

                    {/* BACK SIDE (Light Golden White Theme) */}
                    <div className="absolute inset-0 h-full w-full rounded-3xl bg-gradient-to-br from-amber-50 via-gold-50/90 to-white text-gray-900 p-6 flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden] border-2 border-gold-400 shadow-2xl">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-9 h-9 shrink-0 aspect-square rounded-xl bg-gradient-to-br ${val.bgGradient} flex items-center justify-center text-base text-gray-900 font-bold shadow-md`}>
                              <i className={`fas ${val.icon} ${val.id === 3 || val.id === 5 || val.id === 6 ? 'text-white' : 'text-gray-900'}`}></i>
                            </div>
                            <h4 className="text-lg font-extrabold font-display text-gold-900">{val.title}</h4>
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-wider text-gold-900 bg-gold-200/80 px-2 py-0.5 rounded-full border border-gold-300">
                            Core Moral
                          </span>
                        </div>

                        <p className="text-gray-700 text-xs leading-relaxed mb-3">
                          {val.description}
                        </p>

                        <blockquote className="p-2.5 rounded-xl bg-gold-100/80 border-l-4 border-gold-500 italic text-gold-950 text-[11px] font-serif shadow-sm">
                          {val.quote}
                        </blockquote>
                      </div>

                      {/* Footer Text: Resuming in 3s... */}
                      <div className="pt-2 border-t border-gold-200 flex items-center justify-between text-[11px] font-bold text-gold-800">
                        <span>Resuming in 3s...</span>
                        <i className="fas fa-history text-[10px] animate-spin"></i>
                      </div>
                    </div>

                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>

      </div>
    </section>
  )
}

export default Values
