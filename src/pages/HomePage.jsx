import React from 'react'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Statistics from '../sections/Statistics'
import Academics from '../sections/Academics'
import WhyChooseUs from '../sections/WhyChooseUs'
import Values from '../sections/Values'
import Facilities from '../sections/Facilities'
import Gallery from '../sections/Gallery'
import News from '../sections/News'
import Testimonials from '../sections/Testimonials'
import FAQ from '../sections/FAQ'
import Contact from '../sections/Contact'
import CTABanner from '../sections/CTABanner'

const HomePage = () => {
  return (
    <main>
      <Hero />
      <Statistics />
      <About />
      <Academics />
      <WhyChooseUs />
      <Values />
      <Facilities />
      <Gallery />
      <News />
      <Testimonials />
      <FAQ />
      <Contact />
      <CTABanner />
    </main>
  )
}

export default HomePage