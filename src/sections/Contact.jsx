import React, { useState } from 'react'
import AnimationWrapper from '../components/common/AnimationWrapper'

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    grade: 'Primary School (Class 1-5)',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        grade: 'Primary School (Class 1-5)',
        message: ''
      })
    }, 4000)
  }

  return (
    <section className="py-24 sm:py-32 bg-white relative overflow-hidden border-b border-gray-100" id="contact">
      <div className="absolute top-10 right-10 w-96 h-96 bg-gold-200/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-5 space-y-8">
            <AnimationWrapper>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-gold-100 border border-gold-300 text-gold-800 text-xs font-extrabold uppercase tracking-wider shadow-sm mb-4">
                <i className="fas fa-envelope text-gold-600"></i>
                Admission Inquiry
              </div>

              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display text-gray-900 tracking-tight leading-[1.15] mb-5">
                How can we help <span className="gradient-gold">you today?</span>
              </h2>

              <p className="text-gray-600 text-base sm:text-lg leading-relaxed font-normal">
                Our dedicated admissions & counseling team is just a message or call away. Reach out to schedule a campus visit or inquire about seat availability.
              </p>
            </AnimationWrapper>

            <div className="space-y-6 pt-2">
              <AnimationWrapper animation="fadeInUp" delay={0.1}>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 font-bold flex items-center justify-center text-xl shrink-0 shadow-sm group-hover:bg-gold-500 group-hover:text-gray-900 transition-all">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email</div>
                    <a href="mailto:admissions@excellenceschool.edu.in" className="text-base font-extrabold text-gray-900 hover:text-gold-700 transition-colors">
                      admissions@excellenceschool.edu.in
                    </a>
                  </div>
                </div>
              </AnimationWrapper>

              <AnimationWrapper animation="fadeInUp" delay={0.2}>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 font-bold flex items-center justify-center text-xl shrink-0 shadow-sm group-hover:bg-gold-500 group-hover:text-gray-900 transition-all">
                    <i className="fas fa-phone-alt"></i>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone</div>
                    <a href="tel:+911234567890" className="text-base font-extrabold text-gray-900 hover:text-gold-700 transition-colors">
                      +91 98765 43210 / +91 12345 67890
                    </a>
                  </div>
                </div>
              </AnimationWrapper>

              <AnimationWrapper animation="fadeInUp" delay={0.3}>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 font-bold flex items-center justify-center text-xl shrink-0 shadow-sm group-hover:bg-gold-500 group-hover:text-gray-900 transition-all">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Location</div>
                    <div className="text-sm font-extrabold text-gray-900 leading-snug">
                      Station Road, Near Railway Station, Aligarh, UP 202001
                    </div>
                  </div>
                </div>
              </AnimationWrapper>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimationWrapper animation="scaleIn">
              <div className="p-8 sm:p-12 rounded-3xl bg-slate-50/80 border border-slate-200/80 shadow-2xl shadow-gray-200/60 backdrop-blur-md">
                {submitted ? (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-20 h-20 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center mx-auto text-3xl font-extrabold shadow-inner">
                      <i className="fas fa-check"></i>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-display">Inquiry Submitted!</h3>
                    <p className="text-gray-600 text-sm max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Excellence International School. Our admissions counselor will get in touch with you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-bold text-gray-800 mb-2">
                          First name<span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          placeholder="e.g. Ramesh"
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-gray-900 placeholder:text-gray-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none text-sm font-medium shadow-sm transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-800 mb-2">
                          Last name<span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          placeholder="e.g. Kumar"
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-gray-900 placeholder:text-gray-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none text-sm font-medium shadow-sm transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-bold text-gray-800 mb-2">
                          Email address<span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@example.com"
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-gray-900 placeholder:text-gray-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none text-sm font-medium shadow-sm transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-800 mb-2">
                          Target grade / Class<span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formData.grade}
                          onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-gray-900 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none text-sm font-medium shadow-sm transition-all"
                        >
                          <option>Playgroup & Nursery</option>
                          <option>Pre-Primary School (KG)</option>
                          <option>Primary School (Class 1-5)</option>
                          <option>Middle School (Class 6-8)</option>
                          <option>Secondary & Sr. Secondary (Class 9-12)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-800 mb-2">
                        Phone number<span className="text-red-500">*</span>
                      </label>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 px-3.5 py-3.5 bg-slate-100 border border-slate-200 rounded-xl text-sm font-bold text-gray-700 shrink-0">
                          <span>🇮🇳</span>
                          <span>+91</span>
                        </div>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="98765 43210"
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-gray-900 placeholder:text-gray-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none text-sm font-medium shadow-sm transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-800 mb-2">
                        Message / Questions<span className="text-red-500">*</span>
                      </label>
                      <textarea
                        rows="4"
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Enter a question, campus visit request, or fee inquiry..."
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-gray-900 placeholder:text-gray-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none text-sm font-medium shadow-sm transition-all resize-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="px-10 py-4 bg-gold-500 hover:bg-gold-400 text-gray-900 font-extrabold text-sm sm:text-base rounded-xl shadow-lg shadow-gold-500/30 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
                      >
                        <span>Submit Inquiry</span>
                        <i className="fas fa-arrow-right text-xs"></i>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </AnimationWrapper>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
