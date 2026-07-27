import React from 'react'
import PageHeader from '../components/layout/PageHeader'
import Contact from '../sections/Contact'

const ContactPage = () => {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Get in touch with our admissions office, principal desk, or administrative department."
        badge="Reach Out Today"
      />
      <Contact />
    </>
  )
}

export default ContactPage
