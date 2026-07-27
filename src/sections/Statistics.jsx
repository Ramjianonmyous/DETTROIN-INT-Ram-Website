import React, { useState, useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'
import AnimationWrapper from '../components/common/AnimationWrapper'

const CounterNumber = ({ targetValue }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const numericTarget = parseInt(targetValue.replace(/,/g, ''), 10) || 0

  useEffect(() => {
    if (!isInView) return

    const end = numericTarget
    const duration = 2200 // 2.2 seconds smooth count up
    const startTime = performance.now()

    const updateCounter = (currentTime) => {
      const elapsedTime = currentTime - startTime
      const progress = Math.min(elapsedTime / duration, 1)
      
      // Cubic ease-out curve
      const easeProgress = 1 - Math.pow(1 - progress, 3)
      const currentCount = Math.floor(easeProgress * end)

      setCount(currentCount)

      if (progress < 1) {
        requestAnimationFrame(updateCounter)
      } else {
        setCount(end)
      }
    }

    requestAnimationFrame(updateCounter)
  }, [isInView, numericTarget])

  const formattedCount = targetValue.includes(',') ? count.toLocaleString('en-US') : count

  return <span ref={ref}>{isInView ? formattedCount : '0'}</span>
}

const Statistics = () => {
  const stats = [
    { value: '100', suffix: '%', label: 'Board Pass Rate' },
    { value: '2,500', suffix: '+', label: 'Happy Students' },
    { value: '150', suffix: '+', label: 'Expert Educators' },
    { value: '45', suffix: '+', label: 'Co-curricular Clubs' },
  ]

  return (
    <section className="min-h-[45vh] flex items-center justify-center bg-white border-b border-gray-100 py-8 sm:py-12">
      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 text-center">
          {stats.map((stat, idx) => (
            <AnimationWrapper key={idx} delay={idx * 0.1}>
              <div className="flex flex-col items-center justify-center">
                
                {/* Large Stat Number starting from 0 */}
                <div className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight font-display leading-none flex items-baseline justify-center">
                  <CounterNumber targetValue={stat.value} />
                  <span className="text-gold-500 font-bold ml-1">{stat.suffix}</span>
                </div>

                {/* Stat Label */}
                <p className="text-gray-500 text-sm sm:text-base font-semibold leading-relaxed mt-3 max-w-[200px]">
                  {stat.label}
                </p>

              </div>
            </AnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Statistics
