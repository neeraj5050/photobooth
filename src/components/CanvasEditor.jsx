import React, { useRef, useEffect, useImperativeHandle, forwardRef, useState, useCallback } from 'react'
import * as fabric from 'fabric'

const CanvasEditor = forwardRef(({ image, onStateChange }, ref) => {
  const containerRef = useRef(null)
  const canvasElRef = useRef(null)
  const fabricRef = useRef(null)
  const [canvasReady, setCanvasReady] = useState(false)

  // Initialize fabric canvas
  useEffect(() => {
    if (!canvasElRef.current || fabricRef.current) return

    const canvas = new fabric.Canvas(canvasElRef.current, {
      backgroundColor: '#1a1a2e',
      selection: true,
      preserveObjectStacking: true,
    })

    fabricRef.current = canvas
    setCanvasReady(true)

    return () => {
      canvas.dispose()
      fabricRef.current = null
    }
  }, [])

  // Load image when it changes
  useEffect(() => {
    if (!fabricRef.current || !image) return
    loadImage(image)
  }, [image, canvasReady])

  // Resize handler
  useEffect(() => {
    const handleResize = () => {
      if (!fabricRef.current || !containerRef.current) return
      fitCanvasToContainer()
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [canvasReady])

  const fitCanvasToContainer = useCallback(() => {
    if (!fabricRef.current || !containerRef.current) return
    const canvas = fabricRef.current
    const container = containerRef.current
    const { width, height } = container.getBoundingClientRect()

    canvas.setDimensions({ width: width - 8, height: height - 8 })
    canvas.renderAll()
  }, [])

  const loadImage = useCallback((imgSrc) => {
    const canvas = fabricRef.current
    if (!canvas || !containerRef.current) return

    const imgEl = new Image()
    imgEl.crossOrigin = 'anonymous'
    imgEl.onload = () => {
      const container = containerRef.current
      if (!container) return
      const { width: cw, height: ch } = container.getBoundingClientRect()
      const canvasWidth = Math.max(cw - 8, 100)
      const canvasHeight = Math.max(ch - 8, 100)
      canvas.setDimensions({ width: canvasWidth, height: canvasHeight })
      // Remove all objects instead of clear() to avoid context issues
      const objects = canvas.getObjects().slice()
      objects.forEach(obj => canvas.remove(obj))

      const fabricImg = new fabric.FabricImage(imgEl, {
        selectable: false,
        evented: false,
        hasControls: false,
        hasBorders: false,
        lockMovementX: true,
        lockMovementY: true,
      })

      // Scale image to fit canvas
      const scaleX = canvasWidth / imgEl.width
      const scaleY = canvasHeight / imgEl.height
      const scale = Math.min(scaleX, scaleY)

      fabricImg.scale(scale)
      fabricImg.set({
        left: (canvasWidth - imgEl.width * scale) / 2,
        top: (canvasHeight - imgEl.height * scale) / 2,
      })

      // Tag it so we can find the base image later
      fabricImg._isBaseImage = true

      canvas.add(fabricImg)
      canvas.sendObjectToBack(fabricImg)
      canvas.renderAll()
    }
    imgEl.src = imgSrc
  }, [])

  // Expose methods to parent
  useImperativeHandle(ref, () => ({
    getCanvas: () => fabricRef.current,

    getCanvasState: () => {
      if (!fabricRef.current) return null
      return fabricRef.current.toJSON(['_isBaseImage', 'selectable', 'evented'])
    },

    loadCanvasState: (state) => {
      if (!fabricRef.current || !state) return
      fabricRef.current.loadFromJSON(state).then(() => {
        fabricRef.current.renderAll()
      })
    },

    resetToImage: (imgSrc) => {
      if (!fabricRef.current) return
      loadImage(imgSrc)
    },

    // Transform operations
    rotate90: () => {
      const canvas = fabricRef.current
      if (!canvas) return
      const objects = canvas.getObjects()
      const baseImg = objects.find(o => o._isBaseImage)
      if (baseImg) {
        baseImg.rotate((baseImg.angle || 0) + 90)
        canvas.renderAll()
        onStateChange?.()
      }
    },

    flipH: () => {
      const canvas = fabricRef.current
      if (!canvas) return
      const active = canvas.getActiveObject()
      const target = active || canvas.getObjects().find(o => o._isBaseImage)
      if (target) {
        target.set('flipX', !target.flipX)
        canvas.renderAll()
        onStateChange?.()
      }
    },

    flipV: () => {
      const canvas = fabricRef.current
      if (!canvas) return
      const active = canvas.getActiveObject()
      const target = active || canvas.getObjects().find(o => o._isBaseImage)
      if (target) {
        target.set('flipY', !target.flipY)
        canvas.renderAll()
        onStateChange?.()
      }
    },

    // Apply CSS filter to base image
    applyFilter: (cssFilter, filterId) => {
      const canvas = fabricRef.current
      if (!canvas) return
      const baseImg = canvas.getObjects().find(o => o._isBaseImage)
      if (!baseImg) return

      // Clear existing filters
      baseImg.filters = []

      if (filterId === 'none') {
        baseImg.applyFilters()
        canvas.renderAll()
        onStateChange?.()
        return
      }

      // Map CSS filter concepts to Fabric.js filters
      const filters = []
      if (filterId === 'bw') {
        filters.push(new fabric.filters.Grayscale())
        filters.push(new fabric.filters.Contrast({ contrast: 0.1 }))
      } else if (filterId === 'sepia') {
        filters.push(new fabric.filters.Sepia())
      } else if (filterId === 'vintage') {
        filters.push(new fabric.filters.Sepia())
        filters.push(new fabric.filters.Contrast({ contrast: 0.1 }))
        filters.push(new fabric.filters.Brightness({ brightness: -0.05 }))
      } else if (filterId === 'hdr') {
        filters.push(new fabric.filters.Contrast({ contrast: 0.4 }))
        filters.push(new fabric.filters.Saturation({ saturation: 0.5 }))
      } else if (filterId === 'cool') {
        filters.push(new fabric.filters.Saturation({ saturation: -0.2 }))
        filters.push(new fabric.filters.HueRotation({ rotation: 0.06 }))
      } else if (filterId === 'warm') {
        filters.push(new fabric.filters.Saturation({ saturation: 0.3 }))
        filters.push(new fabric.filters.HueRotation({ rotation: -0.04 }))
        filters.push(new fabric.filters.Brightness({ brightness: 0.05 }))
      } else if (filterId === 'neon') {
        filters.push(new fabric.filters.Contrast({ contrast: 0.5 }))
        filters.push(new fabric.filters.Saturation({ saturation: 1.5 }))
        filters.push(new fabric.filters.Brightness({ brightness: 0.1 }))
      } else if (filterId === 'comic') {
        filters.push(new fabric.filters.Contrast({ contrast: 0.6 }))
        filters.push(new fabric.filters.Saturation({ saturation: 0.6 }))
        filters.push(new fabric.filters.Brightness({ brightness: 0.05 }))
      } else if (filterId === 'halftone') {
        filters.push(new fabric.filters.Grayscale({ mode: 'average' }))
        filters.push(new fabric.filters.Contrast({ contrast: 0.3 }))
      } else if (filterId === 'sketch') {
        filters.push(new fabric.filters.Grayscale())
        filters.push(new fabric.filters.Contrast({ contrast: 0.8 }))
        filters.push(new fabric.filters.Brightness({ brightness: 0.15 }))
      } else if (filterId === 'pop') {
        filters.push(new fabric.filters.Contrast({ contrast: 0.5 }))
        filters.push(new fabric.filters.Saturation({ saturation: 1 }))
        filters.push(new fabric.filters.HueRotation({ rotation: 0.08 }))
      }

      baseImg.filters = filters
      baseImg.applyFilters()
      canvas.renderAll()
      onStateChange?.()
    },

    // Adjustments
    applyAdjustments: ({ brightness, contrast, saturation }) => {
      const canvas = fabricRef.current
      if (!canvas) return
      const baseImg = canvas.getObjects().find(o => o._isBaseImage)
      if (!baseImg) return

      baseImg.filters = [
        new fabric.filters.Brightness({ brightness: brightness / 100 }),
        new fabric.filters.Contrast({ contrast: contrast / 100 }),
        new fabric.filters.Saturation({ saturation: saturation / 100 }),
      ]
      baseImg.applyFilters()
      canvas.renderAll()
    },

    // Add text to canvas
    addText: (text, options = {}) => {
      const canvas = fabricRef.current
      if (!canvas) return
      const textObj = new fabric.IText(text, {
        left: canvas.width / 2 - 80,
        top: canvas.height / 2 - 30,
        fontFamily: options.fontFamily || 'Bangers',
        fontSize: options.fontSize || 48,
        fill: options.fill || '#FFD700',
        stroke: options.stroke || '#000',
        strokeWidth: options.strokeWidth || 3,
        textAlign: 'center',
        shadow: new fabric.Shadow({ color: 'rgba(0,0,0,0.5)', blur: 4, offsetX: 2, offsetY: 2 }),
      })
      canvas.add(textObj)
      canvas.setActiveObject(textObj)
      canvas.renderAll()
      onStateChange?.()
    },

    // Add sticker (emoji text)
    addSticker: (emoji) => {
      const canvas = fabricRef.current
      if (!canvas) return
      const stickerText = new fabric.IText(emoji, {
        left: canvas.width / 2 - 30,
        top: canvas.height / 2 - 30,
        fontSize: 64,
        fontFamily: 'Arial',
        selectable: true,
        hasControls: true,
      })
      canvas.add(stickerText)
      canvas.setActiveObject(stickerText)
      canvas.renderAll()
      onStateChange?.()
    },

    // Add comic badge as SVG group
    addBadge: (text, bgColor, textColor) => {
      const canvas = fabricRef.current
      if (!canvas) return

      // Create starburst as a polygon
      const points = 12
      const outerR = 60
      const innerR = 42
      const burstPoints = []
      for (let i = 0; i < points * 2; i++) {
        const angle = (i * Math.PI) / points - Math.PI / 2
        const r = i % 2 === 0 ? outerR : innerR
        burstPoints.push({
          x: r * Math.cos(angle),
          y: r * Math.sin(angle)
        })
      }

      const burst = new fabric.Polygon(burstPoints, {
        fill: bgColor,
        stroke: '#000',
        strokeWidth: 3,
        left: canvas.width / 2 - 60,
        top: canvas.height / 2 - 60,
      })

      const label = new fabric.IText(text, {
        fontSize: 22,
        fontFamily: 'Bangers',
        fill: textColor,
        stroke: '#000',
        strokeWidth: 1,
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        left: canvas.width / 2,
        top: canvas.height / 2,
      })

      const group = new fabric.Group([burst, label], {
        left: canvas.width / 2 - 60,
        top: canvas.height / 2 - 60,
      })

      canvas.add(group)
      canvas.setActiveObject(group)
      canvas.renderAll()
      onStateChange?.()
    },

    // Apply frame (draws border on canvas edges)
    applyFrame: (frameConfig) => {
      const canvas = fabricRef.current
      if (!canvas) return

      // Remove existing frame objects
      const existing = canvas.getObjects().filter(o => o._isFrame)
      existing.forEach(o => canvas.remove(o))

      if (frameConfig.borderWidth === 0) {
        canvas.renderAll()
        return
      }

      const bw = frameConfig.borderWidth
      const w = canvas.width
      const h = canvas.height
      const r = frameConfig.borderRadius || 0

      // Create 4 border rects
      const borders = [
        new fabric.Rect({ left: 0, top: 0, width: w, height: bw, fill: frameConfig.borderColor }),
        new fabric.Rect({ left: 0, top: h - bw, width: w, height: bw, fill: frameConfig.borderColor }),
        new fabric.Rect({ left: 0, top: 0, width: bw, height: h, fill: frameConfig.borderColor }),
        new fabric.Rect({ left: w - bw, top: 0, width: bw, height: h, fill: frameConfig.borderColor }),
      ]

      borders.forEach(b => {
        b.set({ selectable: false, evented: false, _isFrame: true })
        canvas.add(b)
      })

      canvas.renderAll()
      onStateChange?.()
    },

    // Delete selected object
    deleteSelected: () => {
      const canvas = fabricRef.current
      if (!canvas) return
      const active = canvas.getActiveObject()
      if (active && !active._isBaseImage) {
        canvas.remove(active)
        canvas.renderAll()
        onStateChange?.()
      }
    },

    // Export canvas
    toDataURL: (format = 'png', quality = 1) => {
      const canvas = fabricRef.current
      if (!canvas) return null
      canvas.discardActiveObject()
      canvas.renderAll()
      return canvas.toDataURL({ format, quality })
    },

    toBlob: (format = 'image/png', quality = 1) => {
      const canvas = fabricRef.current
      if (!canvas) return null
      canvas.discardActiveObject()
      canvas.renderAll()
      const dataURL = canvas.toDataURL({ format: format.split('/')[1], quality })
      const arr = dataURL.split(',')
      const mime = arr[0].match(/:(.*?);/)?.[1]
      const bstr = atob(arr[1])
      let n = bstr.length
      const u8arr = new Uint8Array(n)
      while (n--) u8arr[n] = bstr.charCodeAt(n)
      return new Blob([u8arr], { type: mime })
    },
  }), [loadImage, onStateChange])

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center">
      <canvas ref={canvasElRef} />
    </div>
  )
})

CanvasEditor.displayName = 'CanvasEditor'
export default CanvasEditor
