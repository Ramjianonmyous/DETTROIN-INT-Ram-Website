import React from 'react'
import PageHeader from '../components/layout/PageHeader'
import News from '../sections/News'
import FAQ from '../sections/FAQ'

const NewsPage = () => {
  return (
    <>
      <PageHeader
        title="News & Events Bulletin"
        subtitle="Stay updated with the latest happenings, academic announcements, and student achievements."
        badge="Official School Gazette"
      />
      <News />
      <FAQ />
    </>
  )
}

export default NewsPage
