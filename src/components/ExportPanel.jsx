import React, { useState } from 'react'
import { Download, Share2, Image } from 'lucide-react'

export default function ExportPanel({ canvasRef }) {
  const [format, setFormat] = useState('png')
  const [quality, setQuality] = useState(92)
  const [shareStatus, setShareStatus] = useState('')

  const handleDownload = () => {
    if (!canvasRef.current) return
    const dataURL = canvasRef.current.toDataURL(format, quality / 100)
    if (!dataURL) return

    const link = document.createElement('a')
    link.download = `photostudio-comic.${format}`
    link.href = dataURL
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleShare = async () => {
    if (!canvasRef.current) return
    setShareStatus('')

    const blob = canvasRef.current.toBlob(`image/${format}`, quality / 100)
    if (!blob) return

    if (navigator.canShare && navigator.canShare({ files: [new File([blob], `photo.${format}`, { type: `image/${format}` })] })) {
      try {
        const file = new File([blob], `photostudio-comic.${format}`, { type: `image/${format}` })
        await navigator.share({
          title: 'PhotoStudio Comic',
          text: 'Check out my comic-style photo! 🎨',
          files: [file],
        })
        setShareStatus('Shared successfully!')
      } catch (err) {
        if (err.name !== 'AbortError') {
          setShareStatus('Share cancelled')
        }
      }
    } else {
      // Fallback to download
      handleDownload()
      setShareStatus('Sharing not supported — downloaded instead!')
    }
  }

  return (
    <div className="space-y-5">
      <h3 className="font-[Bangers] text-lg text-comic-yellow tracking-wide">EXPORT</h3>

      {/* Format Selection */}
      <div>
        <label className="text-xs text-gray-400 mb-2 block">Format</label>
        <div className="flex gap-2">
          {['png', 'jpeg'].map(f => (
            <button
              key={f}
              className={`comic-btn comic-btn-small flex-1 ${
                format === f ? 'comic-btn-primary' : ''
              }`}
              style={{
                background: format === f ? undefined : 'var(--color-comic-panel)',
                color: format === f ? '#000' : '#ccc'
              }}
              onClick={() => setFormat(f)}
            >
              <Image size={14} /> {f.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Quality Slider (for JPEG) */}
      {format === 'jpeg' && (
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs text-gray-400">Quality</label>
            <span className="text-xs text-comic-yellow font-[Bangers]">{quality}%</span>
          </div>
          <input type="range" className="comic-slider" min="10" max="100" value={quality}
            onChange={e => setQuality(Number(e.target.value))} />
        </div>
      )}

      {/* Download Button */}
      <button
        id="btn-download"
        className="comic-btn comic-btn-primary w-full text-xl py-4"
        onClick={handleDownload}
      >
        <Download size={22} />
        DOWNLOAD!
      </button>

      {/* Share Button */}
      <button
        id="btn-share"
        className="comic-btn comic-btn-blue w-full text-xl py-4"
        onClick={handleShare}
      >
        <Share2 size={22} />
        SHARE!
      </button>

      {/* Decorative burst */}
      <div className="flex justify-center pt-2">
        <div className="comic-burst" style={{ padding: '14px 22px', fontSize: '0.7rem' }}>
          ⭐ FREE ⭐
        </div>
      </div>

      {shareStatus && (
        <div className="speech-bubble text-sm text-center mt-4">
          {shareStatus}
        </div>
      )}

      <p className="text-xs text-gray-500 text-center mt-2">
        No data is uploaded — everything stays on your device!
      </p>
    </div>
  )
}
