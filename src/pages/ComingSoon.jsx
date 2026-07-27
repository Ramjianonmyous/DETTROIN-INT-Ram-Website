import React from 'react'
import { Link } from 'react-router-dom'

const ComingSoon = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-lg">
        <div className="w-16 h-16 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center mx-auto text-2xl mb-4">
          <i className="fas fa-tools"></i>
        </div>
        <h1 className="text-3xl font-bold font-display text-gray-900 mb-2">Section Under Updates</h1>
        <p className="text-gray-600 text-sm mb-6">We are currently updating this section for the 2026-2027 academic session.</p>
        <Link to="/" className="px-6 py-3 bg-primary-500 text-white rounded-xl font-bold text-sm hover:bg-primary-600">
          Back to Home
        </Link>
      </div>
    </section>
  )
}

export default ComingSoon
