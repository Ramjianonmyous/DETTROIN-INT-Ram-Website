import React from 'react'
import PageHeader from '../components/layout/PageHeader'
import Contact from '../sections/Contact'
import FAQ from '../sections/FAQ'

const AdmissionsPage = () => {
  return (
    <>
      <PageHeader
        title="Admissions 2026 - 2027"
        subtitle="Join our community of scholars and future leaders. Simple, transparent admission process."
        badge="Session 2026-27 Open"
      />
      
      <section className="py-16 bg-white">
        <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold font-display text-gray-900 mb-4">4-Step Admission Process</h2>
            <p className="text-gray-600">Follow these easy steps to enroll your child at Excellence International School.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Submit Inquiry', desc: 'Fill out the online application form or visit the campus.' },
              { step: '02', stepName: 'Campus Tour', title: 'Campus Visit', desc: 'Schedule a walk-through with our admissions counselor.' },
              { step: '03', title: 'Student Interaction', desc: 'Informal interaction for primary or skill assessment test for higher grades.' },
              { step: '04', title: 'Fee & Enrollment', desc: 'Submit required documents and confirm seat booking.' },
            ].map((st, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-gray-50 border border-gray-200 text-center relative">
                <span className="text-4xl font-extrabold text-gold-500/20 font-display absolute top-3 right-4">{st.step}</span>
                <div className="w-12 h-12 rounded-full bg-gold-500 text-gray-900 font-bold flex items-center justify-center mx-auto mb-4">{st.step}</div>
                <h3 className="font-bold text-gray-900 mb-2">{st.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
      <FAQ />
    </>
  )
}

export default AdmissionsPage
