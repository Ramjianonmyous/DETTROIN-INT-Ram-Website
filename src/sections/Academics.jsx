import React from 'react'
import { Link } from 'react-router-dom'
import AnimationWrapper from '../components/common/AnimationWrapper'

const Academics = () => {
  const programs = [
    {
      title: 'Pre-Primary School',
      grades: 'Pre-K to Kindergarten',
      description: 'Activity-based learning focusing on motor skills, speech, socialization, and creative exploration.',
      icon: 'fa-child',
      color: 'bg-emerald-50 text-emerald-600'
    },
    {
      title: 'Primary School',
      grades: 'Grades 1 to 5',
      description: 'Building strong fundamentals in mathematics, languages, environmental science, and creative arts.',
      icon: 'fa-book-open',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      title: 'Middle School',
      grades: 'Grades 6 to 8',
      description: 'Encouraging analytical reasoning, science experiments, computer skills, and teamwork.',
      icon: 'fa-microscope',
      color: 'bg-amber-50 text-amber-600'
    },
    {
      title: 'Senior Secondary',
      grades: 'Grades 9 to 12',
      description: 'Specialized science, commerce, and humanities streams for competitive university admissions.',
      icon: 'fa-graduation-cap',
      color: 'bg-purple-50 text-purple-600'
    }
  ]

  return (
    <section className="py-20 bg-gray-50 relative">
      <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6">
        <AnimationWrapper>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-semibold mb-4">
              Academic Programs
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-gray-900 mb-4">
              Comprehensive<span className="gradient-gold"><br></br>Educational</span> Pathways
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Designed to ignite curiosity and build academic mastery at every stage of growth.
            </p>
          </div>
        </AnimationWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, idx) => (
            <AnimationWrapper key={idx} delay={idx * 0.1}>
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 h-full flex flex-col justify-between hover:-translate-y-2 transition-all">
                <div>
                  <div className={`w-14 h-14 rounded-2xl ${program.color} flex items-center justify-center text-2xl mb-6`}>
                    <i className={`fas ${program.icon}`}></i>
                  </div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{program.grades}</span>
                  <h3 className="text-xl font-bold text-gray-900 font-display mt-1 mb-3">{program.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">{program.description}</p>
                </div>
                <Link to="/academics" className="text-sm font-bold text-gold-700 hover:text-gold-800 flex items-center gap-2">
                  View Syllabus <i className="fas fa-arrow-right text-xs"></i>
                </Link>
              </div>
            </AnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Academics
