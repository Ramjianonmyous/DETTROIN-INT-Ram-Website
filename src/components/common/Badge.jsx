import React from 'react'

const Badge = ({ children, variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-primary-100 text-primary-700 border-primary-200',
    gold: 'bg-gold-100 text-gold-700 border-gold-200',
    gray: 'bg-gray-100 text-gray-700 border-gray-200',
    success: 'bg-green-100 text-green-700 border-green-200'
  }

  return (
    <span className={`inline-block px-3.5 py-1 rounded-full text-xs font-semibold border ${variants[variant] || variants.primary} ${className}`}>
      {children}
    </span>
  )
}

export default Badge
