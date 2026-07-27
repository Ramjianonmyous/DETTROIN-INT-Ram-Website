import React from 'react'
import { Link } from 'react-router-dom'
import AnimationWrapper from '../components/common/AnimationWrapper'

const Gallery = () => {
  const previewPhotos = [
    [
      { id: 1, title: 'Jungle Safari Fun', category: 'Events', image: '/galleryphotos/photo1.png', aspect: 'aspect-[4/5]' },
      { id: 2, title: 'Joyful Playroom', category: 'Activities', image: '/galleryphotos/photo2.png', aspect: 'aspect-[16/9]' },
    ],
    [
      { id: 3, title: 'Doll House Corner', category: 'Classroom', image: '/galleryphotos/photo3.png', aspect: 'aspect-[3/4]' },
      { id: 4, title: 'Soft Toys Zone', category: 'Activities', image: '/galleryphotos/photo4.png', aspect: 'aspect-[4/3]' },
    ],
    [
      { id: 5, title: 'Creative Workshop', category: 'Art & Craft', image: '/galleryphotos/photo5.png', aspect: 'aspect-[16/9]' },
      { id: 6, title: 'Storytelling Hour', category: 'Classroom', image: '/galleryphotos/photo6.png', aspect: 'aspect-[3/4]' },
    ],
    [
      { id: 7, title: 'Outdoor Playfield', category: 'Sports', image: '/galleryphotos/photo7.png', aspect: 'aspect-[4/5]' },
      { id: 8, title: 'Annual Celebration', category: 'Events', image: '/galleryphotos/photo8.png', aspect: 'aspect-[1/1]' },
    ],
    [
      { id: 9, title: 'Robotics & Science', category: 'STREAM', image: '/galleryphotos/photo9.png', aspect: 'aspect-[4/5]' },
      { id: 10, title: 'Music & Arts', category: 'Activities', image: '/galleryphotos/photo10.png', aspect: 'aspect-[16/9]' },
    ]
  ]

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6">
        
        {/* Section Header */}
        <AnimationWrapper>
          <div className="flex flex-col sm:flex-row justify-between items-end mb-12">
            <div>
              <span className="inline-block px-4 py-1.5 bg-gold-100 text-gold-800 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                Photo Gallery
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900">
                Snapshots of School Life
              </h2>
            </div>
            <Link to="/gallery" className="mt-4 sm:mt-0 font-bold text-gold-700 hover:text-gold-800 flex items-center gap-2">
              View All 21 Photos <i className="fas fa-arrow-right text-xs"></i>
            </Link>
          </div>
        </AnimationWrapper>

        {/* 5-Column Masonry Photo Wall Preview */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {previewPhotos.map((colPhotos, colIdx) => (
            <div key={colIdx} className="space-y-3.5 sm:space-y-4">
              {colPhotos.map((photo, idx) => (
                <AnimationWrapper key={photo.id} delay={(colIdx * 0.05) + (idx * 0.05)}>
                  <Link
                    to="/gallery"
                    className={`relative block w-full ${photo.aspect} rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-gray-200/80 bg-gray-900 group cursor-pointer transition-all duration-300 hover:scale-[1.03] hover:z-20`}
                  >
                    <img
                      src={photo.image}
                      alt={photo.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="inline-block px-2 py-0.5 bg-gold-500/90 text-gray-900 rounded-md text-[10px] font-bold uppercase tracking-wider mb-1">
                        {photo.category}
                      </span>
                      <h4 className="text-xs font-bold leading-snug line-clamp-1">
                        {photo.title}
                      </h4>
                    </div>
                  </Link>
                </AnimationWrapper>
              ))}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Gallery
