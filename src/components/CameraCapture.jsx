import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Camera, X, RotateCcw, SwitchCamera } from 'lucide-react'

export default function CameraCapture({ onCapture, onCancel }) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const streamRef = useRef(null)
  const [facingMode, setFacingMode] = useState('user')
  const [countdown, setCountdown] = useState(null)
  const [error, setError] = useState(null)
  const [isReady, setIsReady] = useState(false)

  const startCamera = useCallback(async (facing) => {
    // Stop existing stream
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop())
    }
    setIsReady(false)
    setError(null)

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.onloadedmetadata = () => {
          videoRef.current.play()
          setIsReady(true)
        }
      }
    } catch (err) {
      console.error('Camera error:', err)
      setError(
        err.name === 'NotAllowedError'
          ? 'Camera access denied! Please allow camera permission.'
          : err.name === 'NotFoundError'
          ? 'No camera found on this device!'
          : `Camera error: ${err.message}`
      )
    }
  }, [])

  useEffect(() => {
    startCamera(facingMode)
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop())
      }
    }
  }, [facingMode, startCamera])

  const switchCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user')
  }

  const capturePhoto = () => {
    setCountdown(3)
  }

  useEffect(() => {
    if (countdown === null) return
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 800)
      return () => clearTimeout(timer)
    }
    // Countdown hit 0 — take the shot
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(video, 0, 0)
      const imageData = canvas.toDataURL('image/png')
      // Stop stream
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop())
      }
      onCapture(imageData)
    }
    setCountdown(null)
  }, [countdown, onCapture])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 halftone-bg"
      style={{ background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)' }}>
      
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-[Bangers] text-3xl text-comic-yellow tracking-wider">
            📸 CAMERA
          </h2>
          <button className="comic-icon-btn" onClick={onCancel}>
            <X size={20} />
          </button>
        </div>

        {/* Camera Feed */}
        <div className="comic-panel relative overflow-hidden" style={{ aspectRatio: '16/10' }}>
          {error ? (
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="speech-bubble max-w-sm text-center">
                <p className="font-[Bangers] text-xl text-comic-red mb-2">OOPS!</p>
                <p className="text-sm">{error}</p>
                <button className="comic-btn comic-btn-small comic-btn-primary mt-3"
                  onClick={() => startCamera(facingMode)}>
                  <RotateCcw size={14} /> Try Again
                </button>
              </div>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
                style={{ transform: facingMode === 'user' ? 'scaleX(-1)' : 'none' }}
              />
              {!isReady && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/70">
                  <div className="comic-burst comic-loading" style={{ padding: '25px 35px' }}>
                    <span className="text-sm">LOADING...</span>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Countdown Overlay */}
          {countdown !== null && countdown > 0 && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-20">
              <span key={countdown} className="countdown-number">{countdown}</span>
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-6">
          <button className="comic-icon-btn" onClick={switchCamera} title="Switch Camera">
            <SwitchCamera size={22} />
          </button>
          <button
            id="btn-snap"
            className="comic-btn comic-btn-danger text-2xl px-8 py-4"
            onClick={capturePhoto}
            disabled={!isReady || countdown !== null}
            style={{ opacity: (!isReady || countdown !== null) ? 0.5 : 1 }}
          >
            <Camera size={28} />
            SNAP!
          </button>
          <button className="comic-icon-btn" onClick={onCancel} title="Cancel">
            <X size={22} />
          </button>
        </div>
      </div>
    </div>
  )
}
