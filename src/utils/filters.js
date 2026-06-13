/**
 * Photo filter definitions.
 * Each filter has a CSS filter string and/or a canvas pixel manipulation function.
 */

export const FILTERS = [
  { id: 'none', name: 'Original', css: 'none' },
  { id: 'vintage', name: 'Vintage', css: 'sepia(0.4) contrast(1.1) brightness(0.95) saturate(1.3)' },
  { id: 'bw', name: 'B&W', css: 'grayscale(1) contrast(1.1)' },
  { id: 'sepia', name: 'Sepia', css: 'sepia(0.9) contrast(1.05) brightness(0.95)' },
  { id: 'hdr', name: 'HDR', css: 'contrast(1.4) saturate(1.5) brightness(1.05)' },
  { id: 'cool', name: 'Cool', css: 'saturate(0.8) hue-rotate(20deg) brightness(1.05)' },
  { id: 'warm', name: 'Warm', css: 'saturate(1.3) hue-rotate(-15deg) brightness(1.05) sepia(0.15)' },
  { id: 'neon', name: 'Neon', css: 'contrast(1.5) saturate(2.5) brightness(1.1)' },
  { id: 'comic', name: 'Comic', css: 'contrast(1.8) saturate(1.6) brightness(1.05)', isCanvas: true },
  { id: 'halftone', name: 'Halftone', css: 'contrast(1.3) grayscale(0.3)', isCanvas: true },
  { id: 'sketch', name: 'Sketch', css: 'grayscale(1) contrast(2) brightness(1.2)', isCanvas: true },
  { id: 'pop', name: 'Pop Art', css: 'contrast(1.6) saturate(2) brightness(1.1) hue-rotate(30deg)' },
]

/**
 * Apply a canvas-based filter (for filters that need pixel manipulation beyond CSS)
 */
export function applyCanvasFilter(canvas, filterId) {
  const ctx = canvas.getContext('2d')
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const data = imageData.data

  switch (filterId) {
    case 'comic':
      // Posterize + high contrast
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.round(data[i] / 64) * 64       // R
        data[i + 1] = Math.round(data[i + 1] / 64) * 64 // G
        data[i + 2] = Math.round(data[i + 2] / 64) * 64 // B
      }
      break

    case 'sketch':
      // Edge detection (Sobel-like)
      const width = canvas.width
      const copy = new Uint8ClampedArray(data)
      for (let y = 1; y < canvas.height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const idx = (y * width + x) * 4
          const idxL = (y * width + (x - 1)) * 4
          const idxR = (y * width + (x + 1)) * 4
          const idxU = ((y - 1) * width + x) * 4
          const idxD = ((y + 1) * width + x) * 4

          const gx = -copy[idxL] + copy[idxR]
          const gy = -copy[idxU] + copy[idxD]
          const edge = Math.min(255, Math.sqrt(gx * gx + gy * gy))
          const val = 255 - edge
          data[idx] = val
          data[idx + 1] = val
          data[idx + 2] = val
        }
      }
      break

    case 'halftone':
      // Simplified halftone - dot pattern
      const dotSize = 4
      const w = canvas.width
      const h = canvas.height
      for (let y = 0; y < h; y += dotSize) {
        for (let x = 0; x < w; x += dotSize) {
          const idx2 = (y * w + x) * 4
          const avg = (data[idx2] + data[idx2 + 1] + data[idx2 + 2]) / 3
          const radius = (avg / 255) * dotSize
          // Fill block with black, then draw "dot" as lighter area
          for (let dy = 0; dy < dotSize && y + dy < h; dy++) {
            for (let dx = 0; dx < dotSize && x + dx < w; dx++) {
              const pi = ((y + dy) * w + (x + dx)) * 4
              const dist = Math.sqrt((dx - dotSize / 2) ** 2 + (dy - dotSize / 2) ** 2)
              if (dist < radius / 2) {
                // Keep original-ish color
                data[pi] = Math.min(255, data[pi] + 30)
                data[pi + 1] = Math.min(255, data[pi + 1] + 30)
                data[pi + 2] = Math.min(255, data[pi + 2] + 30)
              } else {
                data[pi] = Math.max(0, data[pi] - 60)
                data[pi + 1] = Math.max(0, data[pi + 1] - 60)
                data[pi + 2] = Math.max(0, data[pi + 2] - 60)
              }
            }
          }
        }
      }
      break
  }

  ctx.putImageData(imageData, 0, 0)
}

/**
 * Apply CSS filter to a canvas by drawing through a temporary canvas
 */
export function applyCSSFilterToCanvas(sourceCanvas, cssFilter) {
  const tempCanvas = document.createElement('canvas')
  tempCanvas.width = sourceCanvas.width
  tempCanvas.height = sourceCanvas.height
  const ctx = tempCanvas.getContext('2d')
  ctx.filter = cssFilter
  ctx.drawImage(sourceCanvas, 0, 0)
  return tempCanvas
}
