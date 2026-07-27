import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Academics', path: '/academics' },
    { label: 'Admissions', path: '/admissions' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'News', path: '/news' },
    { label: 'Contact', path: '/contact' },
  ]

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-gray-200/50 py-1' 
          : 'bg-white/90 backdrop-blur-md border-b border-gray-100 py-2'
      }`}>
        <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src="/logo.png" 
                alt="Excellence International School Logo" 
                className="h-14 w-auto object-contain drop-shadow-sm group-hover:scale-105 transition-transform" 
              />
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold font-display leading-tight text-gray-900">
                  Excellence<br/>International School
                </h1>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 text-sm font-bold rounded-xl transition-all duration-200 ${
                    location.pathname === link.path
                      ? 'text-gold-800 bg-gold-100'
                      : 'text-gray-700 hover:text-gold-700 hover:bg-gold-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              
              {/* CTA Buttons */}
              <div className="ml-4 flex items-center gap-3">
                <Link
                  to="/contact#contact"
                  onClick={(e) => {
                    const el = document.getElementById('contact')
                    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }) }
                  }}
                  className="px-5 py-2.5 text-sm font-bold text-gold-700 border-2 border-gold-500 rounded-xl hover:bg-gold-50 transition-all"
                >
                  Enquire Now
                </Link>
                <Link
                  to="/admissions#contact"
                  onClick={(e) => {
                    const el = document.getElementById('contact')
                    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }) }
                  }}
                  className="btn-primary px-6 py-2.5 text-sm font-bold text-gray-900 bg-gold-500 rounded-xl shadow-md shadow-gold-500/30 hover:bg-gold-400 hover:shadow-lg"
                >
                  Apply Now
                </Link>
              </div>
            </nav>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-800 hover:text-gold-600 focus:outline-none"
              aria-label="Toggle Mobile Menu"
            >
              <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>

          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 px-6 pt-4 pb-6 space-y-3 shadow-xl">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 text-base font-bold rounded-xl transition-all ${
                  location.pathname === link.path
                    ? 'text-gold-800 bg-gold-100'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <Link
                to="/contact#contact"
                onClick={(e) => {
                  setIsMobileMenuOpen(false)
                  const el = document.getElementById('contact')
                  if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }) }
                }}
                className="w-full text-center py-3 text-sm font-bold text-gold-700 border-2 border-gold-500 rounded-xl"
              >
                Enquire Now
              </Link>
              <Link
                to="/admissions#contact"
                onClick={(e) => {
                  setIsMobileMenuOpen(false)
                  const el = document.getElementById('contact')
                  if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }) }
                }}
                className="w-full text-center py-3 text-sm font-bold text-gray-900 bg-gold-500 rounded-xl shadow-md"
              >
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  )
}

export default Navbar