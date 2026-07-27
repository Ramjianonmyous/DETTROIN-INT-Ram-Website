import React from 'react'

const Card = ({ 
  children, 
  hover = true, 
  padding = 'md', 
  className = '',
  ...props 
}) => {
  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10'
  }

  return (
    <div 
      className={`
        bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-100
        ${hover ? 'card-hover cursor-pointer' : ''}
        ${paddings[padding]}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card