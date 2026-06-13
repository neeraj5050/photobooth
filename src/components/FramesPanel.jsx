import React, { useState } from 'react'
import { FRAMES } from '../utils/assets.js'

export default function FramesPanel({ canvasRef, onApply }) {
  const [activeFrame, setActiveFrame] = useState('f9') // 'No Frame' by default

  const applyFrame = (frame) => {
    setActiveFrame(frame.id)
    canvasRef.current?.applyFrame(frame)
    onApply?.()
  }

  return (
    <div>
      <h3 className="font-[Bangers] text-lg text-comic-yellow tracking-wide mb-3">FRAMES</h3>
      
      <div className="asset-grid">
        {FRAMES.map(frame => (
          <div
            key={frame.id}
            className={`asset-item ${activeFrame === frame.id ? '!bg-comic-yellow !text-black' : ''}`}
            onClick={() => applyFrame(frame)}
            title={frame.name}
          >
            <div className="w-10 h-10 flex items-center justify-center"
              style={{
                border: frame.borderWidth > 0
                  ? `${Math.min(frame.borderWidth, 4)}px ${frame.borderStyle} ${frame.borderColor}`
                  : '2px dashed #555',
                borderRadius: `${Math.min(frame.borderRadius, 8)}px`,
              }}>
              <span className="text-xs font-[Bangers] tracking-wide opacity-60">
                {frame.borderWidth > 0 ? 'F' : '✕'}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <p className="text-xs text-gray-500 mt-3 text-center">
        {FRAMES.find(f => f.id === activeFrame)?.name || 'None'}
      </p>
    </div>
  )
}
