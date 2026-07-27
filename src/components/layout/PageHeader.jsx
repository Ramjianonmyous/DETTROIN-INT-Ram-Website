import React from 'react'

const PageHeader = ({ title, subtitle, badge }) => {
  return (
    <div className="bg-gradient-to-b from-amber-100/90 via-gold-100/60 to-amber-50/30 text-gray-900 pt-32 pb-16 border-b border-gold-200/80 relative overflow-hidden">
      {/* Background Soft Gold Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-amber-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1800px] mx-auto px-2 sm:px-4 lg:px-6 text-center relative z-10">
        {badge && (
          <span className="inline-block px-4 py-1.5 bg-gold-200/80 text-gold-900 border border-gold-300 rounded-full text-xs font-extrabold uppercase tracking-wider mb-4 shadow-sm">
            {badge}
          </span>
        )}
        <h1 className="text-4xl sm:text-5xl font-extrabold font-display text-gray-900 tracking-tight mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}

export default PageHeader
