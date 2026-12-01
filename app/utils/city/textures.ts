import * as THREE from 'three'

function hex(color: string) {
  const ctx = document.createElement('canvas').getContext('2d')
  if (!ctx) return color
  return color
}

export function createWindowTexture(options?: { warm?: boolean; columns?: number; rows?: number }) {
  const columns = options?.columns ?? 8
  const rows = options?.rows ?? 16
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('No 2D context')

  ctx.fillStyle = '#141920'
  ctx.fillRect(0, 0, 64, 128)

  const cellW = 64 / columns
  const cellH = 128 / rows

  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < columns; x += 1) {
      const lit = Math.random() > 0.38
      if (!lit) continue
      const warm = options?.warm ? Math.random() > 0.55 : Math.random() > 0.82
      ctx.globalAlpha = 0.45 + Math.random() * 0.5
      ctx.fillStyle = warm ? '#F59E0B' : '#4D9FFF'
      ctx.fillRect(x * cellW + 1.2, y * cellH + 1.4, cellW - 2.4, cellH - 2.6)
    }
  }

  ctx.globalAlpha = 1
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.anisotropy = 4
  texture.needsUpdate = true
  return texture
}

export function createSignTexture(title: string, subtitle = '', accent = '#4D9FFF') {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('No 2D context')

  ctx.fillStyle = '#10141B'
  ctx.fillRect(0, 0, 512, 256)
  ctx.fillStyle = accent
  ctx.fillRect(0, 0, 8, 256)
  ctx.fillStyle = '#8D96A5'
  ctx.font = '500 22px "IBM Plex Mono", monospace'
  ctx.fillText(subtitle, 36, 72)
  ctx.fillStyle = '#F5F7FA'
  ctx.font = '700 42px Syne, sans-serif'
  wrapText(ctx, title, 36, 128, 440, 48)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  void hex
  return texture
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(' ')
  let line = ''
  let offset = 0
  for (const word of words) {
    const test = `${line}${word} `
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + offset)
      line = `${word} `
      offset += lineHeight
    } else {
      line = test
    }
  }
  ctx.fillText(line, x, y + offset)
}

export function createGridTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('No 2D context')
  ctx.fillStyle = '#0b0e13'
  ctx.fillRect(0, 0, 256, 256)
  ctx.strokeStyle = 'rgba(77, 159, 255, 0.08)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.lineTo(256, 0)
  ctx.moveTo(0, 0)
  ctx.lineTo(0, 256)
  ctx.stroke()
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(80, 80)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}
