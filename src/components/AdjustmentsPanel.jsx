import React, { useState } from 'react'
import { RotateCw, FlipHorizontal, FlipVertical, Trash2, Sun, Contrast, Droplets } from 'lucide-react'

export default function AdjustmentsPanel({ canvasRef, onApply }) {
  const [brightness, setBrightness] = useState(0)
  const [contrast, setContrast] = useState(0)
  const [saturation, setSaturation] = useState(0)

  const applyAdjustments = (b, c, s) => {
    canvasRef.current?.applyAdjustments({ brightness: b, contrast: c, saturation: s })
  }

  const handleBrightness = (v) => { setBrightness(v); applyAdjustments(v, contrast, saturation) }
  const handleContrast = (v) => { setContrast(v); applyAdjustments(brightness, v, saturation) }
  const handleSaturation = (v) => { setSaturation(v); applyAdjustments(brightness, contrast, v) }

  const resetSliders = () => {
    setBrightness(0); setContrast(0); setSaturation(0)
    applyAdjustments(0, 0, 0)
  }

  return (
    <div className="space-y-5">
      {/* Transform Buttons */}
      <div>
        <h3 className="font-[Bangers] text-lg text-comic-yellow tracking-wide mb-3">TRANSFORM</h3>
        <div className="flex flex-wrap gap-2">
          <button className="comic-btn comic-btn-small comic-btn-primary"
            onClick={() => canvasRef.current?.rotate90()}>
            <RotateCw size={14} /> Rotate
          </button>
          <button className="comic-btn comic-btn-small comic-btn-blue"
            onClick={() => canvasRef.current?.flipH()}>
            <FlipHorizontal size={14} /> Flip H
          </button>
          <button className="comic-btn comic-btn-small comic-btn-blue"
            onClick={() => canvasRef.current?.flipV()}>
            <FlipVertical size={14} /> Flip V
          </button>
          <button className="comic-btn comic-btn-small comic-btn-danger"
            onClick={() => canvasRef.current?.deleteSelected()}>
            <Trash2 size={14} /> Delete
          </button>
        </div>
      </div>

      {/* Sliders */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-[Bangers] text-lg text-comic-yellow tracking-wide">ADJUSTMENTS</h3>
          <button className="text-xs text-gray-400 hover:text-comic-yellow transition-colors font-[Poppins]"
            onClick={resetSliders}>Reset</button>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="flex items-center gap-2 text-sm text-gray-300">
                <Sun size={14} className="text-comic-yellow" /> Brightness
              </label>
              <span className="text-xs text-comic-yellow font-[Bangers]">{brightness}</span>
            </div>
            <input type="range" className="comic-slider" min="-100" max="100" value={brightness}
              onChange={e => handleBrightness(Number(e.target.value))}
              onMouseUp={onApply} onTouchEnd={onApply}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="flex items-center gap-2 text-sm text-gray-300">
                <Contrast size={14} className="text-comic-blue" /> Contrast
              </label>
              <span className="text-xs text-comic-yellow font-[Bangers]">{contrast}</span>
            </div>
            <input type="range" className="comic-slider" min="-100" max="100" value={contrast}
              onChange={e => handleContrast(Number(e.target.value))}
              onMouseUp={onApply} onTouchEnd={onApply}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="flex items-center gap-2 text-sm text-gray-300">
                <Droplets size={14} className="text-comic-pink" /> Saturation
              </label>
              <span className="text-xs text-comic-yellow font-[Bangers]">{saturation}</span>
            </div>
            <input type="range" className="comic-slider" min="-100" max="100" value={saturation}
              onChange={e => handleSaturation(Number(e.target.value))}
              onMouseUp={onApply} onTouchEnd={onApply}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
