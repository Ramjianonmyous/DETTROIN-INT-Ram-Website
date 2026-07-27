import React from 'react'
import PageHeader from '../components/layout/PageHeader'
import Academics from '../sections/Academics'
import Facilities from '../sections/Facilities'
import CTABanner from '../sections/CTABanner'

const AcademicsPage = () => {
  return (
    <>
      <PageHeader
        title="Academic Excellence"
        subtitle="Exploring our CBSE curriculum pathways, STREAM education, and student development programs."
        badge="Curriculum & Programs"
      />
      <Academics />
      <Facilities />
      <CTABanner />
    </>
  )
}

export default AcademicsPage
