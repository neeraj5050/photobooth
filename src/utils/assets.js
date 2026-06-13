/**
 * Sticker data — emoji and SVG comic stickers
 */

export const STICKERS = [
  // Emoji stickers
  { id: 's1', type: 'emoji', content: '⭐', label: 'Star' },
  { id: 's2', type: 'emoji', content: '💥', label: 'Boom' },
  { id: 's3', type: 'emoji', content: '❤️', label: 'Heart' },
  { id: 's4', type: 'emoji', content: '🔥', label: 'Fire' },
  { id: 's5', type: 'emoji', content: '⚡', label: 'Lightning' },
  { id: 's6', type: 'emoji', content: '😎', label: 'Cool' },
  { id: 's7', type: 'emoji', content: '🤩', label: 'Wow' },
  { id: 's8', type: 'emoji', content: '💪', label: 'Strong' },
  { id: 's9', type: 'emoji', content: '🎉', label: 'Party' },
  { id: 's10', type: 'emoji', content: '👑', label: 'Crown' },
  { id: 's11', type: 'emoji', content: '🌟', label: 'Glow' },
  { id: 's12', type: 'emoji', content: '💎', label: 'Diamond' },
  { id: 's13', type: 'emoji', content: '🎯', label: 'Target' },
  { id: 's14', type: 'emoji', content: '🚀', label: 'Rocket' },
  { id: 's15', type: 'emoji', content: '💀', label: 'Skull' },
  { id: 's16', type: 'emoji', content: '👊', label: 'Punch' },
  { id: 's17', type: 'emoji', content: '🦸', label: 'Hero' },
  { id: 's18', type: 'emoji', content: '💣', label: 'Bomb' },
]

/**
 * Comic text badges ("POW", "BAM", etc.)
 */
export const COMIC_BADGES = [
  { id: 'b1', text: 'POW!', bg: '#FFD700', color: '#000' },
  { id: 'b2', text: 'BAM!', bg: '#FF1B1B', color: '#FFF' },
  { id: 'b3', text: 'ZAP!', bg: '#1E90FF', color: '#FFF' },
  { id: 'b4', text: 'BOOM!', bg: '#FF6B35', color: '#000' },
  { id: 'b5', text: 'WHAM!', bg: '#39FF14', color: '#000' },
  { id: 'b6', text: 'KAPOW!', bg: '#FF69B4', color: '#000' },
  { id: 'b7', text: 'CRASH!', bg: '#9B59B6', color: '#FFF' },
  { id: 'b8', text: 'SPLAT!', bg: '#FFD700', color: '#000' },
  { id: 'b9', text: 'WHOOSH!', bg: '#1E90FF', color: '#FFF' },
]

/**
 * Frame definitions — SVG-based frame overlays
 */
export const FRAMES = [
  { id: 'f1', name: 'Classic Panel', borderWidth: 8, borderColor: '#000', borderStyle: 'solid', borderRadius: 0 },
  { id: 'f2', name: 'Rounded Panel', borderWidth: 8, borderColor: '#000', borderStyle: 'solid', borderRadius: 20 },
  { id: 'f3', name: 'Double Border', borderWidth: 4, borderColor: '#000', borderStyle: 'double', borderRadius: 0 },
  { id: 'f4', name: 'Dashed', borderWidth: 6, borderColor: '#FFD700', borderStyle: 'dashed', borderRadius: 0 },
  { id: 'f5', name: 'Yellow Frame', borderWidth: 10, borderColor: '#FFD700', borderStyle: 'solid', borderRadius: 4 },
  { id: 'f6', name: 'Red Frame', borderWidth: 10, borderColor: '#FF1B1B', borderStyle: 'solid', borderRadius: 4 },
  { id: 'f7', name: 'Blue Glow', borderWidth: 6, borderColor: '#1E90FF', borderStyle: 'solid', borderRadius: 12 },
  { id: 'f8', name: 'Neon Green', borderWidth: 6, borderColor: '#39FF14', borderStyle: 'solid', borderRadius: 0 },
  { id: 'f9', name: 'No Frame', borderWidth: 0, borderColor: 'transparent', borderStyle: 'none', borderRadius: 0 },
]

/**
 * Generate SVG for a comic badge starburst
 */
export function createBadgeSVG(text, bgColor = '#FFD700', textColor = '#000', size = 120) {
  const points = 12
  const outerR = size / 2
  const innerR = outerR * 0.7
  let path = ''
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2
    const r = i % 2 === 0 ? outerR : innerR
    const x = outerR + r * Math.cos(angle)
    const y = outerR + r * Math.sin(angle)
    path += `${i === 0 ? 'M' : 'L'} ${x} ${y} `
  }
  path += 'Z'

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <path d="${path}" fill="${bgColor}" stroke="#000" stroke-width="3"/>
    <text x="${size / 2}" y="${size / 2 + 2}" text-anchor="middle" dominant-baseline="central"
      font-family="Bangers, cursive" font-size="${size * 0.22}" fill="${textColor}" stroke="#000" stroke-width="1">
      ${text}
    </text>
  </svg>`
}
