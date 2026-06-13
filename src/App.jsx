import React, { useState, useCallback } from 'react'
import HomePage from './pages/HomePage.jsx'
import EditorPage from './pages/EditorPage.jsx'

export default function App() {
  const [view, setView] = useState('home') // 'home' | 'editor'
  const [initialImage, setInitialImage] = useState(null)

  const handleStartEditing = useCallback((imageData = null) => {
    setInitialImage(imageData)
    setView('editor')
  }, [])

  const handleGoHome = useCallback(() => {
    setInitialImage(null)
    setView('home')
  }, [])

  return (
    <div className="min-h-screen">
      {view === 'home' && <HomePage onStartEditing={handleStartEditing} />}
      {view === 'editor' && (
        <EditorPage initialImage={initialImage} onGoHome={handleGoHome} />
      )}
    </div>
  )
}
