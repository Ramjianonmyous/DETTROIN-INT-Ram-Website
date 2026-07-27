import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-72 bg-white h-full shadow-2xl p-6 flex flex-col justify-between z-10">
        <div>
          <div className="flex justify-between items-center mb-8">
            <span className="font-bold text-lg text-primary-600 font-display">Excellence School</span>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-900">✕</button>
          </div>
          <nav className="space-y-3">
            <Link to="/" onClick={onClose} className="block text-gray-700 font-medium hover:text-primary-600">Home</Link>
            <Link to="/about" onClick={onClose} className="block text-gray-700 font-medium hover:text-primary-600">About</Link>
            <Link to="/academics" onClick={onClose} className="block text-gray-700 font-medium hover:text-primary-600">Academics</Link>
            <Link to="/admissions" onClick={onClose} className="block text-gray-700 font-medium hover:text-primary-600">Admissions</Link>
            <Link to="/contact" onClick={onClose} className="block text-gray-700 font-medium hover:text-primary-600">Contact</Link>
          </nav>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
