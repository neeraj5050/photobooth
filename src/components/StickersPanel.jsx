import React from 'react'
import { STICKERS, COMIC_BADGES } from '../utils/assets.js'

export default function StickersPanel({ canvasRef, onApply }) {
  const addSticker = (emoji) => {
    canvasRef.current?.addSticker(emoji)
    onApply?.()
  }

  const addBadge = (badge) => {
    canvasRef.current?.addBadge(badge.text, badge.bg, badge.color)
    onApply?.()
  }

  return (
    <div className="space-y-5">
      {/* Comic Badges */}
      <div>
        <h3 className="font-[Bangers] text-lg text-comic-yellow tracking-wide mb-3">COMIC BADGES</h3>
        <div className="asset-grid">
          {COMIC_BADGES.map(badge => (
            <div
              key={badge.id}
              className="asset-item cursor-pointer"
              onClick={() => addBadge(badge)}
              title={badge.text}
            >
              <span className="font-[Bangers] text-sm tracking-wide"
                style={{ color: badge.color === '#FFF' || badge.color === '#fff' ? '#fff' : badge.bg }}>
                {badge.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Emoji Stickers */}
      <div>
        <h3 className="font-[Bangers] text-lg text-comic-yellow tracking-wide mb-3">EMOJI STICKERS</h3>
        <div className="asset-grid">
          {STICKERS.map(sticker => (
            <div
              key={sticker.id}
              className="asset-item"
              onClick={() => addSticker(sticker.content)}
              title={sticker.label}
            >
              {sticker.content}
            </div>
          ))}
        </div>
      </div>
      
      <p className="text-xs text-gray-500 text-center">
        Click to add • Drag to move • Corners to resize
      </p>
    </div>
  )
}
