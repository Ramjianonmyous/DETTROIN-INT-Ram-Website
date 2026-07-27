import React from 'react'

const Loader = () => {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  )
}

export default Loader
