import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const NotFound = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white px-4">
      <div className="text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* 404 Number */}
          <h1 className="text-[150px] md:text-[200px] font-bold font-display gradient-text leading-none mb-4">
            404
          </h1>
          
          {/* Error Message */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Oops! Page Not Found
          </h2>
          
          <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track!
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="btn-primary px-8 py-4 bg-primary-500 text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary-500/30 hover:bg-primary-600 inline-flex items-center justify-center gap-2"
            >
              <i className="fas fa-home"></i>
              Go Home
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-gray-100 text-gray-700 rounded-2xl font-bold text-lg hover:bg-gray-200 inline-flex items-center justify-center gap-2"
            >
              <i className="fas fa-envelope"></i>
              Contact Support
            </Link>
          </div>

          {/* Decorative Element */}
          <div className="mt-12">
            <img 
              src="https://illustrations.popsy.co/amber/not-found.svg" 
              alt="Not found illustration" 
              className="w-64 mx-auto opacity-50"
              onError={(e) => e.target.style.display = 'none'}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default NotFound