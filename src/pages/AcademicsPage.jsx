import React from 'react'
import PageHeader from '../components/layout/PageHeader'
import Academics from '../sections/Academics'
import Facilities from '../sections/Facilities'
import CTABanner from '../sections/CTABanner'

const AcademicsPage = () => {
  return (
    <main className="min-h-screen">
      <PageHeader
        title="Academic Excellence"
        subtitle="Exploring our CBSE curriculum pathways, STREAM education, and student development programs."
        badge="Curriculum & Programs"
      />
      <Academics />
      <Facilities />
      <CTABanner />
    </main>
  )
}

export default AcademicsPage
