import React, { useState, useRef } from 'react'
import { Camera, Upload, Sparkles, Zap, Star, Image as ImageIcon } from 'lucide-react'
import CameraCapture from '../components/CameraCapture.jsx'

export default function HomePage({ onStartEditing }) {
  const [showCamera, setShowCamera] = useState(false)
  const fileInputRef = useRef(null)

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      onStartEditing(ev.target.result)
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      onStartEditing(ev.target.result)
    }
    reader.readAsDataURL(file)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  if (showCamera) {
    return (
      <CameraCapture
        onCapture={(imageData) => {
          setShowCamera(false)
          onStartEditing(imageData)
        }}
        onCancel={() => setShowCamera(false)}
      />
    )
  }

  return (
    <div className="min-h-screen halftone-bg relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 40%, #16213e 100%)' }}>
      
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 hero-float opacity-30">
        <div className="comic-burst" style={{ fontSize: '0.7rem', padding: '20px 30px' }}>POW!</div>
      </div>
      <div className="absolute top-20 right-16 hero-float opacity-20" style={{ animationDelay: '1s' }}>
        <div className="comic-burst" style={{ fontSize: '0.7rem', padding: '18px 26px', background: '#FF1B1B', color: '#fff' }}>BAM!</div>
      </div>
      <div className="absolute bottom-32 left-20 hero-float opacity-20" style={{ animationDelay: '2s' }}>
        <div className="comic-burst" style={{ fontSize: '0.6rem', padding: '16px 22px', background: '#1E90FF', color: '#fff' }}>ZAP!</div>
      </div>
      <div className="absolute bottom-20 right-24 hero-float opacity-25" style={{ animationDelay: '1.5s' }}>
        <Star className="text-yellow-400" size={40} />
      </div>
      
      {/* Scattered dots */}
      {[...Array(12)].map((_, i) => (
        <div key={i} className="absolute rounded-full opacity-10"
          style={{
            width: `${6 + Math.random() * 10}px`,
            height: `${6 + Math.random() * 10}px`,
            background: ['#FFD700', '#FF1B1B', '#1E90FF', '#39FF14'][i % 4],
            top: `${10 + Math.random() * 80}%`,
            left: `${5 + Math.random() * 90}%`,
          }}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        
        {/* Title */}
        <div className="hero-pop text-center mb-4">
          <h1 className="font-[Bangers] text-6xl md:text-8xl lg:text-9xl tracking-wider"
            style={{
              background: 'linear-gradient(180deg, #FFD700 0%, #FF6B35 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: 'none',
              filter: 'drop-shadow(3px 3px 0px #000) drop-shadow(6px 6px 0px rgba(0,0,0,0.3))'
            }}>
            PhotoStudio
          </h1>
          <div className="flex items-center justify-center gap-3 -mt-2">
            <Zap className="text-comic-yellow" size={28} />
            <span className="font-[Bangers] text-3xl md:text-4xl lg:text-5xl tracking-widest"
              style={{
                background: 'linear-gradient(180deg, #FF1B1B 0%, #FF69B4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(2px 2px 0px #000)'
              }}>
              COMIC
            </span>
            <Zap className="text-comic-yellow" size={28} />
          </div>
        </div>

        {/* Tagline */}
        <p className="slide-up text-gray-300 text-center text-lg md:text-xl mb-10 max-w-lg font-[Poppins]"
          style={{ animationDelay: '0.3s', opacity: 0 }}>
          Transform your photos into epic comic-book masterpieces — 
          <span className="text-comic-yellow font-semibold"> no signup needed!</span>
        </p>

        {/* Action Buttons */}
        <div className="slide-up flex flex-col sm:flex-row gap-4 mb-12" style={{ animationDelay: '0.5s', opacity: 0 }}>
          <button
            id="btn-upload"
            className="comic-btn comic-btn-primary text-xl px-10 py-4"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={24} />
            Upload Photo
          </button>
          <button
            id="btn-camera"
            className="comic-btn comic-btn-danger text-xl px-10 py-4"
            onClick={() => setShowCamera(true)}
          >
            <Camera size={24} />
            Take Photo
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileUpload}
          />
        </div>

        {/* Drag & Drop Zone */}
        <div
          className="slide-up w-full max-w-2xl"
          style={{ animationDelay: '0.7s', opacity: 0 }}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
          <div className="comic-panel p-8 md:p-12 text-center cursor-pointer hover:border-comic-yellow transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(255, 215, 0, 0.15)', border: '2px dashed rgba(255, 215, 0, 0.4)' }}>
                <ImageIcon size={36} className="text-comic-yellow" />
              </div>
              <p className="font-[Bangers] text-2xl tracking-wide text-comic-yellow">
                DRAG & DROP YOUR IMAGE HERE
              </p>
              <p className="text-gray-400 text-sm">or click anywhere in this panel to browse</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="slide-up mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl w-full px-4"
          style={{ animationDelay: '0.9s', opacity: 0 }}>
          {[
            { icon: <Sparkles size={24} />, title: 'Comic Filters', desc: 'Halftone, sketch, pop-art & more' },
            { icon: <Zap size={24} />, title: 'Stickers & Frames', desc: 'POW! BAM! Comic overlays' },
            { icon: <Star size={24} />, title: '100% Private', desc: 'Everything stays in your browser' },
          ].map((f, i) => (
            <div key={i} className="comic-card p-5 text-center halftone-dense">
              <div className="relative z-10">
                <div className="text-comic-yellow mb-3 flex justify-center">{f.icon}</div>
                <h3 className="font-[Bangers] text-xl tracking-wide text-comic-yellow mb-1">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <p className="mt-16 text-gray-600 text-sm font-[Poppins]">
          No data leaves your device • No accounts • No cookies
        </p>
      </div>
    </div>
  )
}
