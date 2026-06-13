import React, { useState } from 'react'
import { Plus } from 'lucide-react'

const FONTS = [
  { name: 'Bangers', label: 'Comic' },
  { name: 'Poppins', label: 'Clean' },
  { name: 'Arial Black', label: 'Bold' },
  { name: 'Georgia', label: 'Serif' },
  { name: 'Courier New', label: 'Mono' },
]

const COLORS = [
  '#FFD700', '#FF1B1B', '#1E90FF', '#39FF14', '#FF69B4',
  '#FF6B35', '#9B59B6', '#FFFFFF', '#000000', '#00CED1',
]

export default function TextPanel({ canvasRef, onApply }) {
  const [text, setText] = useState('YOUR TEXT!')
  const [font, setFont] = useState('Bangers')
  const [color, setColor] = useState('#FFD700')
  const [strokeColor, setStrokeColor] = useState('#000000')
  const [fontSize, setFontSize] = useState(48)
  const [strokeWidth, setStrokeWidth] = useState(3)

  const addText = () => {
    canvasRef.current?.addText(text, {
      fontFamily: font,
      fill: color,
      stroke: strokeColor,
      strokeWidth,
      fontSize,
    })
    onApply?.()
  }

  return (
    <div className="space-y-4">
      <h3 className="font-[Bangers] text-lg text-comic-yellow tracking-wide">TEXT TOOL</h3>

      {/* Text Input */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Text Content</label>
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          className="w-full px-3 py-2 bg-black/30 border-2 border-black text-white font-[Bangers] text-lg tracking-wide"
          placeholder="Type your text..."
        />
      </div>

      {/* Font Picker */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Font</label>
        <div className="flex flex-wrap gap-1">
          {FONTS.map(f => (
            <button
              key={f.name}
              className={`px-3 py-1 text-xs border-2 border-black transition-all ${
                font === f.name 
                  ? 'bg-comic-yellow text-black box-shadow-[2px_2px_0_#000]' 
                  : 'bg-comic-panel text-gray-300 hover:bg-gray-700'
              }`}
              style={{ fontFamily: f.name, boxShadow: font === f.name ? '2px 2px 0 #000' : 'none' }}
              onClick={() => setFont(f.name)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Font Size */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-xs text-gray-400">Size</label>
          <span className="text-xs text-comic-yellow font-[Bangers]">{fontSize}px</span>
        </div>
        <input type="range" className="comic-slider" min="16" max="120" value={fontSize}
          onChange={e => setFontSize(Number(e.target.value))} />
      </div>

      {/* Fill Color */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Fill Color</label>
        <div className="flex flex-wrap gap-1.5">
          {COLORS.map(c => (
            <button
              key={c}
              className="w-7 h-7 border-2 transition-transform hover:scale-110"
              style={{
                background: c,
                borderColor: color === c ? '#FFD700' : '#000',
                boxShadow: color === c ? '0 0 0 2px #FFD700' : '1px 1px 0 #000',
              }}
              onClick={() => setColor(c)}
            />
          ))}
          <input type="color" value={color} onChange={e => setColor(e.target.value)}
            className="w-7 h-7 border-2 border-black cursor-pointer" title="Custom color" />
        </div>
      </div>

      {/* Stroke Color */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Outline Color</label>
        <div className="flex flex-wrap gap-1.5">
          {['#000000', '#FFFFFF', '#FFD700', '#FF1B1B', '#1E90FF'].map(c => (
            <button
              key={c}
              className="w-7 h-7 border-2 transition-transform hover:scale-110"
              style={{
                background: c,
                borderColor: strokeColor === c ? '#FFD700' : '#333',
                boxShadow: strokeColor === c ? '0 0 0 2px #FFD700' : '1px 1px 0 #000',
              }}
              onClick={() => setStrokeColor(c)}
            />
          ))}
        </div>
      </div>

      {/* Stroke Width */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-xs text-gray-400">Outline Width</label>
          <span className="text-xs text-comic-yellow font-[Bangers]">{strokeWidth}px</span>
        </div>
        <input type="range" className="comic-slider" min="0" max="10" value={strokeWidth}
          onChange={e => setStrokeWidth(Number(e.target.value))} />
      </div>

      {/* Add Button */}
      <button className="comic-btn comic-btn-primary w-full" onClick={addText}>
        <Plus size={18} /> ADD TEXT
      </button>

      <p className="text-xs text-gray-500 text-center">
        Double-click on added text to edit inline
      </p>
    </div>
  )
}
