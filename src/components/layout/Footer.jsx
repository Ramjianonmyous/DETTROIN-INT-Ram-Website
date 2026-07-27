import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/academics', label: 'Academic Programs' },
    { path: '/admissions', label: 'Admissions' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/news', label: 'News & Events' },
    { path: '/contact', label: 'Contact Us' },
  ]

  const programs = [
    { path: '/academics', label: 'Pre-Primary School' },
    { path: '/academics', label: 'Primary School' },
    { path: '/academics', label: 'Middle School' },
    { path: '/academics', label: 'Senior Secondary' },
    { path: '/academics', label: 'Daycare Services' },
    { path: '/academics', label: 'After School Programs' },
  ]

  const socialLinks = [
    { icon: 'fab fa-facebook-f', url: '#', label: 'Facebook' },
    { icon: 'fab fa-instagram', url: '#', label: 'Instagram' },
    { icon: 'fab fa-twitter', url: '#', label: 'Twitter' },
    { icon: 'fab fa-youtube', url: '#', label: 'YouTube' },
    { icon: 'fab fa-whatsapp', url: '#', label: 'WhatsApp' },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-8">
      <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand Info */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <img 
                src="/logo.png" 
                alt="Excellence International School Logo" 
                className="h-16 w-auto object-contain bg-white/95 p-1.5 rounded-xl shadow-md group-hover:scale-105 transition-transform" 
              />
              <div>
                <h3 className="text-white font-bold text-lg font-display leading-tight">Excellence International</h3>
                <p className="text-xs text-gray-400">School</p>
              </div>
            </Link>
            
            <p className="text-sm leading-relaxed mb-6 text-gray-400">
              Excellence International School is one of the leading schools in Aligarh, Uttar Pradesh, committed to nurturing young minds through academic excellence, modern learning methods, and holistic development. Located at Ramghat Road, Aligarh 202001, Uttar Pradesh, India. .
            </p>
            
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gold-500 hover:text-gray-900 transition-all duration-300 hover:-translate-y-1"
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 font-display">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    className="text-sm hover:text-gold-400 transition-colors inline-flex items-center gap-2 group"
                  >
                    <i className="fas fa-chevron-right text-xs text-gold-400 group-hover:translate-x-1 transition-transform"></i>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 font-display">Our Programs</h4>
            <ul className="space-y-3">
              {programs.map((program, idx) => (
                <li key={idx}>
                  <Link
                    to={program.path}
                    className="text-sm hover:text-gold-400 transition-colors inline-flex items-center gap-2 group"
                  >
                    <i className="fas fa-chevron-right text-xs text-gold-400 group-hover:translate-x-1 transition-transform"></i>
                    {program.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 font-display">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <i className="fas fa-map-marker-alt text-gold-400 mt-1 flex-shrink-0"></i>
                <span className="text-sm">Station Road, Near Railway Station,<br/>Aligarh, Uttar Pradesh - 202001</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fas fa-phone-alt text-gold-400 flex-shrink-0"></i>
                <span className="text-sm">+91 12345 67890</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fas fa-envelope text-gold-400 flex-shrink-0"></i>
                <span className="text-sm">info@excellenceschool.edu</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fas fa-clock text-gold-400 flex-shrink-0"></i>
                <span className="text-sm">Mon - Sat: 8:00 AM - 4:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-sm text-gray-400 font-medium">
            © Copyright {currentYear} Excellence International School | All Rights Reserved | Designed By <a href="https://portfolio-2-0-kohl-five.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:text-gold-300 font-semibold underline underline-offset-4 decoration-gold-400/50">Ram Kaithwas</a>
          </p>
          
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer