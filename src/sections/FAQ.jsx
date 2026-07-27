import React, { useState } from 'react'
import AnimationWrapper from '../components/common/AnimationWrapper'

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0)

  const faqs = [
    { q: 'What is the admission procedure for the session 2026-27?', a: 'Parents can fill out the online admission form or visit the school campus. An informal interaction for younger children and an evaluation test for higher grades is conducted.' },
    { q: 'Is the school affiliated with CBSE?', a: 'Yes, Excellence International School is fully affiliated with the Central Board of Secondary Education (CBSE), New Delhi.' },
    { q: 'What sports and extra-curricular activities are available?', a: 'We offer football, basketball, cricket, swimming, martial arts, music, dance, theater, coding, and robotics clubs.' },
    { q: 'Does the school provide transport facilities?', a: 'Yes, air-conditioned school buses with live GPS tracking app coverage are available across major routes in Aligarh.' }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationWrapper>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-semibold mb-3">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900">
              <span className="gradient-gold">Frequently </span>Asked Questions
            </h2>
          </div>
        </AnimationWrapper>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <AnimationWrapper key={idx} delay={idx * 0.1}>
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left font-bold text-gray-900 flex justify-between items-center gap-4 hover:bg-gray-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <i className={`fas fa-chevron-down text-gold-600 transition-transform ${openIdx === idx ? 'rotate-180' : ''}`}></i>
                </button>
                {openIdx === idx && (
                  <div className="px-6 pb-4 text-sm text-gray-600 border-t border-gray-100 pt-3 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            </AnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
