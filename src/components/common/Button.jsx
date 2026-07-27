import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', // primary | secondary | outline | ghost
  size = 'md',        // sm | md | lg
  isLoading = false,
  disabled = false,
  fullWidth = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  onClick,
  type = 'button',
  className = '',
  ...props 
}) => {
  const baseStyles = 'relative inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2'
  
  const variants = {
    primary: 'bg-gold-500 text-gray-900 font-bold shadow-lg shadow-gold-500/30 hover:bg-gold-400 hover:shadow-xl hover:shadow-gold-500/40 active:scale-[0.98]',
    secondary: 'bg-amber-600 text-white font-bold shadow-lg shadow-amber-600/30 hover:bg-amber-500 hover:shadow-xl active:scale-[0.98]',
    outline: 'border-2 border-gold-500 text-gold-700 font-bold bg-transparent hover:bg-gold-100/50 active:scale-[0.98]',
    ghost: 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:scale-[0.98]'
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-3'
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
        btn-primary
      `}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
        </svg>
      )}
      
      {LeftIcon && !isLoading && <LeftIcon className="w-5 h-5" />}
      
      {children}
      
      {RightIcon && !isLoading && <RightIcon className="w-5 h-5 ml-1" />}
    </button>
  )
}

export default Button