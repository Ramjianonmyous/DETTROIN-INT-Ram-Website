import React, { useState } from 'react'
import PageHeader from '../components/layout/PageHeader'
import AnimationWrapper from '../components/common/AnimationWrapper'

/** Campus Photo Gallery Page */

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', 'Activities', 'Events & Celebrations', 'Sports & Fitness', 'Classroom & STREAM', 'Art & Craft']

  const allPhotos = [
    // Column 1
    { id: 1, title: 'Jungle Safari Fun', category: 'Events & Celebrations', image: '/galleryphotos/photo1.png', aspect: 'aspect-[4/5]', col: 1 },
    { id: 2, title: 'Joyful Playroom', category: 'Activities', image: '/galleryphotos/photo2.png', aspect: 'aspect-[16/9]', col: 1 },
    { id: 3, title: 'Doll House Corner', category: 'Classroom & STREAM', image: '/galleryphotos/photo3.png', aspect: 'aspect-[3/4]', col: 1 },
    { id: 4, title: 'Soft Toys Zone', category: 'Activities', image: '/galleryphotos/photo4.png', aspect: 'aspect-[4/3]', col: 1 },

    // Column 2
    { id: 5, title: 'Creative Workshop', category: 'Art & Craft', image: '/galleryphotos/photo5.png', aspect: 'aspect-[16/9]', col: 2 },
    { id: 6, title: 'Storytelling Hour', category: 'Classroom & STREAM', image: '/galleryphotos/photo6.png', aspect: 'aspect-[3/4]', col: 2 },
    { id: 7, title: 'Outdoor Playfield', category: 'Sports & Fitness', image: '/galleryphotos/photo7.png', aspect: 'aspect-[4/5]', col: 2 },
    { id: 8, title: 'Annual Day Celebration', category: 'Events & Celebrations', image: '/galleryphotos/photo8.png', aspect: 'aspect-[1/1]', col: 2 },

    // Column 3
    { id: 9, title: 'Robotics & Science Fair', category: 'Classroom & STREAM', image: '/galleryphotos/photo9.png', aspect: 'aspect-[4/5]', col: 3 },
    { id: 10, title: 'Music & Performing Arts', category: 'Activities', image: '/galleryphotos/photo10.png', aspect: 'aspect-[16/9]', col: 3 },
    { id: 11, title: 'Sports Meet Sprint', category: 'Sports & Fitness', image: '/galleryphotos/photo11.png', aspect: 'aspect-[3/4]', col: 3 },
    { id: 12, title: 'Interactive Smart Class', category: 'Classroom & STREAM', image: '/galleryphotos/photo12.png', aspect: 'aspect-[4/3]', col: 3 },

    // Column 4
    { id: 13, title: 'Art & Craft Exhibition', category: 'Art & Craft', image: '/galleryphotos/photo13.png', aspect: 'aspect-[16/9]', col: 4 },
    { id: 14, title: 'Physical Development', category: 'Sports & Fitness', image: '/galleryphotos/photo14.png', aspect: 'aspect-[3/4]', col: 4 },
    { id: 15, title: 'Little Explorers Club', category: 'Activities', image: '/galleryphotos/photo15.png', aspect: 'aspect-[4/5]', col: 4 },
    { id: 16, title: 'Independence Day Parade', category: 'Events & Celebrations', image: '/galleryphotos/photo16.png', aspect: 'aspect-[1/1]', col: 4 },

    // Column 5
    { id: 17, title: 'STEM & Lego Building', category: 'Classroom & STREAM', image: '/galleryphotos/photo17.png', aspect: 'aspect-[4/5]', col: 5 },
    { id: 18, title: 'Yoga & Wellness Session', category: 'Sports & Fitness', image: '/galleryphotos/photo18.png', aspect: 'aspect-[16/9]', col: 5 },
    { id: 19, title: 'Festival Celebration', category: 'Events & Celebrations', image: '/galleryphotos/photo19.png', aspect: 'aspect-[3/4]', col: 5 },
    { id: 20, title: 'Creative Clay Modeling', category: 'Art & Craft', image: '/galleryphotos/photo20.png', aspect: 'aspect-[4/3]', col: 5 },
    { id: 21, title: 'Joyful Smiles', category: 'Activities', image: '/galleryphotos/photo21.png', aspect: 'aspect-[1/1]', col: 5 },
  ]

  const filteredPhotos = activeCategory === 'All'
    ? allPhotos
    : allPhotos.filter(p => p.category === activeCategory)

  // Group photos into 5 columns for Masonry layout matching reference structure
  const columns = [
    filteredPhotos.filter((_, idx) => idx % 5 === 0),
    filteredPhotos.filter((_, idx) => idx % 5 === 1),
    filteredPhotos.filter((_, idx) => idx % 5 === 2),
    filteredPhotos.filter((_, idx) => idx % 5 === 3),
    filteredPhotos.filter((_, idx) => idx % 5 === 4),
  ]

  return (
    <div className="pt-20 bg-gray-50 min-h-screen pb-20">
      <PageHeader
        title="Campus Photo Gallery"
        subtitle="Explore all 21 real snapshots of student activities, classroom learning, sports, and school events."
        badge="Photo Collection"
      />

      <section className="py-12">
        <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6">
          
          {/* Category Filter Pills */}
          <AnimationWrapper>
            <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    activeCategory === cat
                      ? 'bg-gold-500 text-gray-900 shadow-md shadow-gold-500/30 scale-105'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimationWrapper>

          {/* 5-Column Masonry Wall Photo Grid Matching Reference Structure */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {columns.map((colPhotos, colIdx) => (
              <div key={colIdx} className="space-y-3.5 sm:space-y-4">
                {colPhotos.map((photo, idx) => (
                  <AnimationWrapper key={photo.id} delay={(colIdx * 0.05) + (idx * 0.05)}>
                    <div
                      onClick={() => setSelectedImage(photo)}
                      className={`relative w-full ${photo.aspect} rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-gray-200/80 bg-gray-900 group cursor-pointer transition-all duration-300 hover:scale-[1.03] hover:z-20`}
                    >
                      <img
                        src={photo.image}
                        alt={photo.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      
                      {/* Gradient Overlay & Badge */}
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                      
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <span className="inline-block px-2 py-0.5 bg-gold-500/90 text-gray-900 rounded-md text-[10px] font-bold uppercase tracking-wider mb-1">
                          {photo.category}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold leading-snug line-clamp-1">
                          {photo.title}
                        </h4>
                      </div>
                    </div>
                  </AnimationWrapper>
                ))}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Lightbox Modal Popup Viewer */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-gray-950/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-white p-4 sm:p-6 rounded-3xl max-w-4xl w-full shadow-2xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-gray-900/80 hover:bg-gold-500 text-white hover:text-gray-900 font-bold flex items-center justify-center text-lg transition-all"
            >
              ✕
            </button>
            <div className="max-h-[75vh] overflow-hidden rounded-2xl bg-gray-950 mb-4 flex items-center justify-center">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-full max-h-[75vh] object-contain"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <span className="px-3 py-1 bg-gold-100 text-gold-800 rounded-full text-xs font-bold uppercase tracking-wider">
                  {selectedImage.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-gray-900 mt-1">{selectedImage.title}</h3>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default GalleryPage
