import React from 'react'
import { motion } from 'framer-motion'
import AnimationWrapper from '../components/common/AnimationWrapper'

const Testimonials = () => {
  const topReviews = [
    {
      name: 'Kavita Agarwal',
      parentOf: 'Parent of: Diya Agarwal, Class 1',
      rating: 5,
      text: 'The school not only focuses on academics but also builds strong values. My child is learning responsibility, honesty, respect, and teamwork while having fun, making friends, and enjoying every moment at school.',
      avatar: '/testimonials/kavita.png'
    },
    {
      name: 'Rakesh Sharma',
      parentOf: 'Parent of: Aarav Sharma, Class 5',
      rating: 5,
      text: 'Excellence International School has been amazing for my child. The teachers are caring, lessons are fun, and my child is growing in confidence, learning new skills, and enjoying school every day.',
      avatar: '/testimonials/rakesh.png'
    },
    {
      name: 'Anita Singh',
      parentOf: 'Parent of: Aarohi Singh, Class 2',
      rating: 5,
      text: 'Excellence International School makes learning exciting with hands-on activities, group projects, and creative lessons. My child is developing critical thinking, confidence, and problem-solving skills while enjoying school.',
      avatar: '/testimonials/anita.png'
    }
  ]

  const bottomReviews = [
    {
      name: 'Amit Gupta',
      parentOf: 'Parent of: Vivaan Gupta, Class 7',
      rating: 5,
      text: 'My daughter enjoys learning, playing sports, and exploring her creativity here. The school balances academics with fun activities, helping children grow socially, emotionally, and intellectually in a supportive environment.',
      avatar: '/testimonials/amit.png'
    },
    {
      name: 'Pooja Mehta',
      parentOf: 'Parent of: Riya Mehta, Class 4',
      rating: 5,
      text: 'Teachers at Excellence International School are patient, kind, and dedicated. They make sure every child understands lessons, encourages questions, and supports students to reach their full potential in a caring environment.',
      avatar: '/testimonials/pooja.png'
    },
    {
      name: 'Sanjay Patel',
      parentOf: 'Parent of: Krish Patel, Class 6',
      rating: 5,
      text: 'The school gives my children a global view of the world. They learn about different cultures, teamwork, and respect while developing skills that prepare them for the future academically and personally.',
      avatar: '/testimonials/sanjay.png'
    }
  ]

  const topLoop = [...topReviews, ...topReviews, ...topReviews, ...topReviews]
  const bottomLoop = [...bottomReviews, ...bottomReviews, ...bottomReviews, ...bottomReviews]

  const TestimonialCard = ({ rev }) => (
    <div className="w-[360px] sm:w-[420px] shrink-0 p-8 rounded-3xl bg-gray-50 border border-gray-100 shadow-md hover:shadow-xl transition-all flex flex-col justify-between">
      <div>
        <div className="flex gap-1 text-gold-400 mb-4">
          {[...Array(rev.rating)].map((_, i) => (
            <i key={i} className="fas fa-star text-sm"></i>
          ))}
        </div>
        <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
          "{rev.text}"
        </p>
      </div>

      <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
        <img
          src={rev.avatar}
          alt={rev.name}
          className="w-14 h-14 rounded-full object-cover border-2 border-primary-500 shadow-sm"
        />
        <div>
          <h4 className="font-bold text-gray-900 text-base font-display">{rev.name}</h4>
          <p className="text-xs text-primary-600 font-medium">({rev.parentOf})</p>
        </div>
      </div>
    </div>
  )

  return (
    <section className="py-20 bg-white overflow-hidden" id="testimonials">
      <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6">
        
        {/* Section Header */}
        <AnimationWrapper>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-gray-900 mb-4">
              Testimonials
            </h2>
          </div>
        </AnimationWrapper>

        {/* Row 1: Top 3 Rotate Left to Right */}
        <div className="relative w-full overflow-hidden mb-8 py-2">
          <motion.div
            className="flex gap-6 w-max"
            animate={{ x: ['-50%', '0%'] }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: 65
            }}
          >
            {topLoop.map((rev, idx) => (
              <TestimonialCard key={`top-${idx}`} rev={rev} />
            ))}
          </motion.div>
        </div>

        {/* Row 2: Bottom 3 Rotate Right to Left */}
        <div className="relative w-full overflow-hidden py-2">
          <motion.div
            className="flex gap-6 w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: 65
            }}
          >
            {bottomLoop.map((rev, idx) => (
              <TestimonialCard key={`bottom-${idx}`} rev={rev} />
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}

export default Testimonials
