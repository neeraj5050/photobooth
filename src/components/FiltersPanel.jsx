import React, { useState, useEffect, useRef } from 'react'
import { FILTERS } from '../utils/filters.js'

export default function FiltersPanel({ canvasRef, image, onApply }) {
  const [activeFilter, setActiveFilter] = useState('none')
  const thumbnailsRef = useRef({})

  // Generate tiny thumbnails for filter previews
  useEffect(() => {
    if (!image) return
    const img = new Image()
    img.onload = () => {
      FILTERS.forEach(filter => {
        const thumb = document.createElement('canvas')
        const size = 70
        thumb.width = size
        thumb.height = size
        const ctx = thumb.getContext('2d')
        
        // Draw image centered and cropped to square
        const scale = Math.max(size / img.width, size / img.height)
        const w = img.width * scale
        const h = img.height * scale
        ctx.filter = filter.css === 'none' ? 'none' : filter.css
        ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h)
        
        thumbnailsRef.current[filter.id] = thumb.toDataURL('image/jpeg', 0.5)
      })
      // Force re-render
      setActiveFilter(prev => prev)
    }
    img.src = image
  }, [image])

  const applyFilter = (filter) => {
    setActiveFilter(filter.id)
    canvasRef.current?.applyFilter(filter.css, filter.id)
    onApply?.()
  }

  return (
    <div>
      <h3 className="font-[Bangers] text-lg text-comic-yellow tracking-wide mb-3">FILTERS</h3>
      
      <div className="flex flex-wrap gap-2">
        {FILTERS.map(filter => (
          <div
            key={filter.id}
            className={`filter-thumb ${activeFilter === filter.id ? 'active' : ''}`}
            onClick={() => applyFilter(filter)}
            style={{ width: 70, height: 70 }}
          >
            {thumbnailsRef.current[filter.id] ? (
              <img
                src={thumbnailsRef.current[filter.id]}
                alt={filter.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-gray-500"
                style={{ background: '#222' }}>
                ...
              </div>
            )}
            <div className="filter-label">{filter.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
