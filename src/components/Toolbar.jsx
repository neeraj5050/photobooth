import React from 'react'
import { Sliders, Palette, Frame, Smile, Type, Download } from 'lucide-react'

const TABS = [
  { id: 'adjust', label: 'Adjust', icon: Sliders },
  { id: 'filters', label: 'Filters', icon: Palette },
  { id: 'frames', label: 'Frames', icon: Frame },
  { id: 'stickers', label: 'Stickers', icon: Smile },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'export', label: 'Export', icon: Download },
]

export default function Toolbar({ activePanel, setActivePanel }) {
  return (
    <div className="flex overflow-x-auto no-scrollbar border-b-2 border-black"
      style={{ background: 'var(--color-comic-darker)' }}>
      {TABS.map(tab => {
        const Icon = tab.icon
        const isActive = activePanel === tab.id
        return (
          <button
            key={tab.id}
            className={`toolbar-tab flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 ${isActive ? 'active' : ''}`}
            onClick={() => setActivePanel(tab.id)}
          >
            <Icon size={14} />
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
