import React from 'react'
import { Link } from 'react-router-dom'
import AnimationWrapper from '../components/common/AnimationWrapper'

const News = () => {
  const featuredStory = {
    category: 'STREAM & AI',
    readTime: '3 mins read',
    title: 'Annual STREAM & Innovation Fair 2026: Students Showcase AI & Robotics Projects',
    excerpt: 'Students across all grades presented pioneering STREAM prototypes, AI models, and environmental robotics solutions in our state-of-the-art innovation center.',
    img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80',
    link: '/news'
  }

  const mediumStories = [
    {
      category: 'CBSE ACADEMICS',
      readTime: '5 mins read',
      title: 'Excellence School Achieves 100% Pass Rate in CBSE Board Exams',
      excerpt: 'Our graduating class delivered outstanding board examination results with over 45 students scoring above 95% across science and commerce streams.',
      img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
      link: '/news'
    },
    {
      category: 'SPORTS MEET',
      readTime: '4 mins read',
      title: 'Annual Sports & Athletics Meet 2026: Champions Crowned',
      excerpt: 'Over 800 student athletes competed across football, basketball, swimming, and track & field events in our multi-sport athletic complex.',
      img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
      link: '/news'
    }
  ]

  const popularNews = [
    {
      title: 'Annual Cultural & Music Festival Dates Announced for Session 2026-27',
      category: 'CAMPUS',
      readTime: '4 mins read'
    },
    {
      title: 'Parent-Teacher Conference & Holistic Progress Review Scheduled',
      category: 'NOTICE',
      readTime: '6 mins read'
    },
    {
      title: 'Inter-School Science & Coding Olympiad: Excellence Bagged 1st Prize',
      category: 'ACHIEVEMENTS',
      readTime: '9 mins read'
    },
    {
      title: 'New Digital Knowledge Library & Multimedia Resource Wing Inaugurated',
      category: 'INFRASTRUCTURE',
      readTime: '11 mins read'
    },
    {
      title: 'Admissions Open for Session 2026-2027: Apply Online Today',
      category: 'ADMISSIONS',
      readTime: '4 mins read'
    }
  ]

  return (
    <section className="py-24 sm:py-32 bg-white relative overflow-hidden border-b border-gray-100" id="news">
      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <AnimationWrapper>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 pb-6 border-b border-gray-200">
            <div>
              <span className="inline-block px-3.5 py-1.5 bg-gold-100 border border-gold-300 text-gold-800 rounded-lg text-xs font-extrabold uppercase tracking-wider mb-3 shadow-sm">
                School Bulletin
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display text-gray-900 tracking-tight">
                News & <span className="gradient-gold">Events</span>
              </h2>
            </div>
            <Link
              to="/news"
              className="mt-4 sm:mt-0 text-sm font-extrabold text-gold-700 hover:text-gold-800 inline-flex items-center gap-2 group transition-colors"
            >
              <span>VIEW ALL BULLETIN NOTICES</span>
              <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </div>
        </AnimationWrapper>

        {/* Editorial Grid matching reference image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* LEFT / MAIN CONTENT AREA (8 cols) */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Top Featured Hero Story */}
            <AnimationWrapper animation="fadeInUp">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-gray-200 group">
                <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-gray-100 bg-gray-900 aspect-[1.5/1]">
                  <img
                    src={featuredStory.img}
                    alt={featuredStory.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="lg:col-span-6 space-y-4">
                  {/* Badges */}
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-gold-300 text-gray-900 text-xs font-bold rounded-md shadow-sm">
                      {featuredStory.category}
                    </span>
                    <span className="px-3 py-1 bg-gray-200 text-gray-700 text-xs font-semibold rounded-md">
                      {featuredStory.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-gray-900 leading-tight group-hover:text-gold-700 transition-colors cursor-pointer">
                    <Link to={featuredStory.link}>{featuredStory.title}</Link>
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-normal">
                    {featuredStory.excerpt}
                  </p>
                </div>
              </div>
            </AnimationWrapper>

            {/* Bottom Row (2 Medium Story Cards side-by-side) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {mediumStories.map((story, idx) => (
                <AnimationWrapper key={idx} animation="fadeInUp" delay={idx * 0.1}>
                  <div className="space-y-4 group">
                    <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 bg-gray-900 aspect-[1.6/1]">
                      <img
                        src={story.img}
                        alt={story.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>
                    {/* Badges */}
                    <div className="flex items-center gap-2 pt-1">
                      <span className="px-3 py-1 bg-gold-300 text-gray-900 text-xs font-bold rounded-md shadow-sm">
                        {story.category}
                      </span>
                      <span className="px-3 py-1 bg-gray-200 text-gray-700 text-xs font-semibold rounded-md">
                        {story.readTime}
                      </span>
                    </div>
                    {/* Title */}
                    <h4 className="text-xl font-extrabold font-display text-gray-900 leading-snug group-hover:text-gold-700 transition-colors cursor-pointer">
                      <Link to={story.link}>{story.title}</Link>
                    </h4>
                    {/* Excerpt */}
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-normal">
                      {story.excerpt}
                    </p>
                  </div>
                </AnimationWrapper>
              ))}
            </div>

          </div>

          {/* RIGHT / SIDEBAR AREA (4 cols) */}
          <div className="lg:col-span-4 pl-0 lg:pl-4 space-y-6">
            <AnimationWrapper animation="slideInRight">
              <h3 className="text-base font-extrabold font-display text-gray-900 uppercase tracking-wider border-b-2 border-gray-900 pb-3 mb-6">
                Most popular in news
              </h3>
            </AnimationWrapper>

            <div className="space-y-6">
              {popularNews.map((item, idx) => (
                <AnimationWrapper key={idx} animation="fadeInUp" delay={idx * 0.08}>
                  <div className="pb-6 border-b border-gray-200 last:border-b-0 space-y-2.5 group">
                    <h4 className="text-base sm:text-lg font-bold font-display text-gray-900 leading-snug group-hover:text-gold-700 transition-colors cursor-pointer">
                      <Link to="/news">{item.title}</Link>
                    </h4>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 bg-gold-300 text-gray-900 text-[11px] font-bold rounded">
                        {item.category}
                      </span>
                      <span className="px-2.5 py-0.5 bg-gray-200 text-gray-700 text-[11px] font-semibold rounded">
                        {item.readTime}
                      </span>
                    </div>
                  </div>
                </AnimationWrapper>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default News
