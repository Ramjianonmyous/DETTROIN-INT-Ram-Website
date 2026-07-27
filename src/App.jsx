import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

// Pages
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import AcademicsPage from './pages/AcademicsPage'
import AdmissionsPage from './pages/AdmissionsPage'
import GalleryPage from './pages/GalleryPage'
import NewsPage from './pages/NewsPage'
import ContactPage from './pages/ContactPage'
import NotFound from './pages/NotFound'

// Scroll To Top or Target Hash Element on Route Change
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  React.useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const id = hash.replace('#', '')
        const element = document.getElementById(id)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 120)
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans selection:bg-gold-500 selection:text-gray-900">
        
        {/* Navigation Bar */}
        <Navbar />

        {/* Page Content Routes */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        {/* Footer */}
        <Footer />

        {/* Floating Call Button (Bottom Left) */}
        <a 
          href="tel:+911234567890" 
          className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-[#007AFF] text-white hover:bg-[#0062cc] rounded-full flex items-center justify-center shadow-lg shadow-blue-500/40 transition-all duration-300 hover:scale-110 hover:-rotate-12"
          title="Call School Admissions"
        >
          <i className="fas fa-phone-alt text-2xl"></i>
        </a>

        {/* Floating Official WhatsApp Button (Bottom Right) */}
        <a 
          href="https://wa.me/911234567890?text=Hi,%20I%20want%20to%20know%20about%20admissions" 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] text-white hover:bg-[#20ba5a] rounded-full flex items-center justify-center shadow-lg shadow-green-500/40 transition-all duration-300 hover:scale-110 hover:rotate-12"
          title="Chat on WhatsApp"
        >
          <i className="fab fa-whatsapp text-3xl"></i>
        </a>

        {/* Back to Top Button */}
        <BackToTopButton />
      </div>
    </Router>
  )
}

// Back to Top Component
function BackToTopButton() {
  const [isVisible, setIsVisible] = React.useState(false)

  React.useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    })
  }

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-24 right-6 z-40 w-12 h-12 bg-gold-500 text-gray-900 font-bold rounded-full shadow-lg shadow-gold-500/30 flex items-center justify-center transition-all duration-300 hover:bg-gold-400 ${
        isVisible ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-4 invisible'
      }`}
      aria-label="Back to top"
    >
      <i className="fas fa-arrow-up"></i>
    </button>
  )
}

export default App