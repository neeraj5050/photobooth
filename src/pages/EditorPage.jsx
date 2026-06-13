import React, { useState, useRef, useEffect, useCallback } from 'react'
import {
  Home, Upload, Camera, RotateCw, FlipHorizontal, FlipVertical, Crop,
  Undo2, Redo2, Trash2, ZoomIn, ZoomOut
} from 'lucide-react'
import CanvasEditor from '../components/CanvasEditor.jsx'
import Toolbar from '../components/Toolbar.jsx'
import FiltersPanel from '../components/FiltersPanel.jsx'
import FramesPanel from '../components/FramesPanel.jsx'
import StickersPanel from '../components/StickersPanel.jsx'
import TextPanel from '../components/TextPanel.jsx'
import AdjustmentsPanel from '../components/AdjustmentsPanel.jsx'
import ExportPanel from '../components/ExportPanel.jsx'
import CameraCapture from '../components/CameraCapture.jsx'

export default function EditorPage({ initialImage, onGoHome }) {
  const [image, setImage] = useState(initialImage)
  const [activePanel, setActivePanel] = useState('adjust') // adjust, filters, frames, stickers, text, export
  const [showCamera, setShowCamera] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const canvasEditorRef = useRef(null)
  const fileInputRef = useRef(null)

  // Undo/Redo state
  const [undoStack, setUndoStack] = useState([])
  const [redoStack, setRedoStack] = useState([])

  const saveState = useCallback(() => {
    if (canvasEditorRef.current) {
      const state = canvasEditorRef.current.getCanvasState()
      setUndoStack(prev => [...prev.slice(-19), state])
      setRedoStack([])
    }
  }, [])

  const handleUndo = useCallback(() => {
    if (undoStack.length === 0) return
    const currentState = canvasEditorRef.current?.getCanvasState()
    if (currentState) {
      setRedoStack(prev => [...prev, currentState])
    }
    const prevState = undoStack[undoStack.length - 1]
    setUndoStack(prev => prev.slice(0, -1))
    canvasEditorRef.current?.loadCanvasState(prevState)
  }, [undoStack])

  const handleRedo = useCallback(() => {
    if (redoStack.length === 0) return
    const currentState = canvasEditorRef.current?.getCanvasState()
    if (currentState) {
      setUndoStack(prev => [...prev, currentState])
    }
    const nextState = redoStack[redoStack.length - 1]
    setRedoStack(prev => prev.slice(0, -1))
    canvasEditorRef.current?.loadCanvasState(nextState)
  }, [redoStack])

  const handleReset = useCallback(() => {
    if (image) {
      canvasEditorRef.current?.resetToImage(image)
      setUndoStack([])
      setRedoStack([])
    }
  }, [image])

  const handleUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setIsLoading(true)
    const reader = new FileReader()
    reader.onload = (ev) => {
      setImage(ev.target.result)
      setUndoStack([])
      setRedoStack([])
      setIsLoading(false)
    }
    reader.readAsDataURL(file)
  }

  // Show camera screen
  if (showCamera) {
    return (
      <CameraCapture
        onCapture={(imgData) => {
          setShowCamera(false)
          setImage(imgData)
          setUndoStack([])
          setRedoStack([])
        }}
        onCancel={() => setShowCamera(false)}
      />
    )
  }

  // No image loaded yet — show upload prompt
  if (!image) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 halftone-bg"
        style={{ background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)' }}>
        <h2 className="font-[Bangers] text-4xl text-comic-yellow tracking-wider mb-6">
          LOAD YOUR IMAGE!
        </h2>
        <div className="flex gap-4">
          <button className="comic-btn comic-btn-primary" onClick={() => fileInputRef.current?.click()}>
            <Upload size={20} /> Upload
          </button>
          <button className="comic-btn comic-btn-danger" onClick={() => setShowCamera(true)}>
            <Camera size={20} /> Camera
          </button>
          <button className="comic-btn comic-btn-blue" onClick={onGoHome}>
            <Home size={20} /> Home
          </button>
        </div>
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col halftone-bg"
      style={{ background: 'linear-gradient(180deg, #0f0f1a 0%, #1a1a2e 100%)' }}>
      
      {/* Top Bar */}
      <header className="flex items-center justify-between px-3 py-2 border-b-3 border-black"
        style={{ background: 'var(--color-comic-surface)' }}>
        <div className="flex items-center gap-2">
          <button className="comic-icon-btn" onClick={onGoHome} title="Home">
            <Home size={18} />
          </button>
          <h1 className="font-[Bangers] text-xl text-comic-yellow tracking-wider hidden sm:block">
            PhotoStudio Comic
          </h1>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="comic-icon-btn" onClick={() => fileInputRef.current?.click()} title="Upload New">
            <Upload size={18} />
          </button>
          <button className="comic-icon-btn" onClick={() => setShowCamera(true)} title="Camera">
            <Camera size={18} />
          </button>
          <div className="w-px h-6 bg-gray-600 mx-1" />
          <button className="comic-icon-btn" onClick={handleUndo}
            title="Undo" style={{ opacity: undoStack.length ? 1 : 0.4 }}>
            <Undo2 size={18} />
          </button>
          <button className="comic-icon-btn" onClick={handleRedo}
            title="Redo" style={{ opacity: redoStack.length ? 1 : 0.4 }}>
            <Redo2 size={18} />
          </button>
          <div className="w-px h-6 bg-gray-600 mx-1" />
          <button className="comic-icon-btn" onClick={handleReset} title="Reset"
            style={{ background: 'rgba(255,27,27,0.2)' }}>
            <Trash2 size={18} />
          </button>
        </div>

        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Canvas Area */}
        <div className="flex-1 flex items-center justify-center p-3 min-h-0 relative">
          {isLoading ? (
            <div className="comic-burst comic-loading" style={{ padding: '30px 40px' }}>
              <span className="text-sm">LOADING...</span>
            </div>
          ) : (
            <div className="comic-panel w-full h-full max-h-[calc(100vh-180px)] lg:max-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
              <CanvasEditor ref={canvasEditorRef} image={image} onStateChange={saveState} />
            </div>
          )}
        </div>

        {/* Side Panel */}
        <div className="lg:w-80 w-full lg:h-auto h-72 flex flex-col border-t-3 lg:border-t-0 lg:border-l-3 border-black"
          style={{ background: 'var(--color-comic-surface)' }}>
          {/* Panel Tabs */}
          <Toolbar activePanel={activePanel} setActivePanel={setActivePanel} />
          
          {/* Panel Content */}
          <div className="flex-1 overflow-y-auto p-3 no-scrollbar">
            {activePanel === 'adjust' && (
              <AdjustmentsPanel canvasRef={canvasEditorRef} onApply={saveState} />
            )}
            {activePanel === 'filters' && (
              <FiltersPanel canvasRef={canvasEditorRef} image={image} onApply={saveState} />
            )}
            {activePanel === 'frames' && (
              <FramesPanel canvasRef={canvasEditorRef} onApply={saveState} />
            )}
            {activePanel === 'stickers' && (
              <StickersPanel canvasRef={canvasEditorRef} onApply={saveState} />
            )}
            {activePanel === 'text' && (
              <TextPanel canvasRef={canvasEditorRef} onApply={saveState} />
            )}
            {activePanel === 'export' && (
              <ExportPanel canvasRef={canvasEditorRef} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
