'use client'

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react'

type Particle = { x: number; y: number; z: number; r: number; type: 'grid' | 'star' | 'halo' }

export default function HeroOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(false)
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 })
  const rotationRef = useRef({ x: 0.32, y: -0.45 })
  const drawRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !context) return

    const size = 340
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    canvas.width = size * dpr
    canvas.height = size * dpr
    context.scale(dpr, dpr)

    let seed = 42
    const random = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296 }
    const radius = 105
    const particles: Particle[] = []
    for (let lat = 1; lat < 12; lat += 1) {
      const phi = (lat / 12) * Math.PI
      for (let lon = 0; lon < 28; lon += 1) {
        const theta = (lon / 28) * Math.PI * 2
        particles.push({ x: radius * Math.sin(phi) * Math.cos(theta), y: radius * Math.cos(phi), z: radius * Math.sin(phi) * Math.sin(theta), r: 0.7 + random(), type: 'grid' })
      }
    }
    for (let i = 0; i < 220; i += 1) {
      const u = random(); const v = random(); const theta = Math.PI * 2 * u; const phi = Math.acos(2 * v - 1); const r = radius * (0.72 + random() * 0.28)
      particles.push({ x: r * Math.sin(phi) * Math.cos(theta), y: r * Math.cos(phi), z: r * Math.sin(phi) * Math.sin(theta), r: 0.8 + random() * 1.4, type: 'star' })
    }
    for (let i = 0; i < 80; i += 1) {
      const u = random(); const v = random(); const theta = Math.PI * 2 * u; const phi = Math.acos(2 * v - 1); const r = radius * (1.04 + random() * 0.2)
      particles.push({ x: r * Math.sin(phi) * Math.cos(theta), y: r * Math.cos(phi), z: r * Math.sin(phi) * Math.sin(theta), r: 0.5 + random(), type: 'halo' })
    }

    let frame = 0
    let running = true
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const center = size / 2
    const paint = () => {
      context.clearRect(0, 0, size, size)
      const glow = context.createRadialGradient(center - 28, center - 34, 5, center, center, radius * 1.55)
      glow.addColorStop(0, 'rgba(93,230,255,.22)'); glow.addColorStop(.55, 'rgba(77,142,255,.10)'); glow.addColorStop(1, 'rgba(10,14,23,0)')
      context.fillStyle = glow; context.beginPath(); context.arc(center, center, radius * 1.55, 0, Math.PI * 2); context.fill()
      const body = context.createRadialGradient(center - 28, center - 34, 6, center, center, radius)
      body.addColorStop(0, 'rgba(30,48,84,.55)'); body.addColorStop(.7, 'rgba(13,18,32,.84)'); body.addColorStop(1, 'rgba(10,14,23,.95)')
      context.fillStyle = body; context.beginPath(); context.arc(center, center, radius, 0, Math.PI * 2); context.fill()

      const { x: rotX, y: rotY } = rotationRef.current
      const cosX = Math.cos(rotX); const sinX = Math.sin(rotX); const cosY = Math.cos(rotY); const sinY = Math.sin(rotY)
      const projected = particles.map((point) => {
        const x = point.x * cosY - point.z * sinY
        const z = point.z * cosY + point.x * sinY
        const y2 = point.y * cosX - z * sinX
        const z2 = z * cosX + point.y * sinX
        const scale = 330 / (330 + z2)
        return { x: center + x * scale, y: center + y2 * scale, z: z2, r: point.r * scale, type: point.type }
      }).sort((a, b) => b.z - a.z)

      for (const point of projected) {
        const depth = Math.max(0, (radius - point.z) / (radius * 2))
        const alpha = point.type === 'halo' ? 0.2 + depth * 0.4 : 0.14 + depth * 0.78
        const tint = (point.x + point.y - size) / (radius * 2.2)
        const mix = Math.max(0, Math.min(1, 0.5 + tint * 0.65))
        const red = Math.round(93 + (150 * mix))
        const green = Math.round(230 - (120 * mix))
        const blue = Math.round(255 - (110 * mix))
        context.fillStyle = `rgba(${red},${green},${blue},${alpha})`
        context.beginPath(); context.arc(point.x, point.y, Math.max(0.45, point.r), 0, Math.PI * 2); context.fill()
      }
      const rim = context.createLinearGradient(center - radius, center - radius, center + radius, center + radius)
      rim.addColorStop(0, 'rgba(93,230,255,.88)'); rim.addColorStop(.55, 'rgba(77,142,255,.6)'); rim.addColorStop(1, 'rgba(168,125,255,.72)')
      context.strokeStyle = rim; context.lineWidth = 1.7; context.beginPath(); context.arc(center, center, radius, 0, Math.PI * 2); context.stroke()
    }
    drawRef.current = paint
    const tick = () => {
      if (!running) return
      if (!pausedRef.current && !dragRef.current.active && !reduced) rotationRef.current.y += 0.004
      paint()
      if (!reduced) frame = requestAnimationFrame(tick)
    }
    tick()

    return () => { running = false; cancelAnimationFrame(frame); drawRef.current = null }
  }, [])

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return
    const dx = event.clientX - dragRef.current.x; const dy = event.clientY - dragRef.current.y
    dragRef.current.x = event.clientX; dragRef.current.y = event.clientY
    rotationRef.current.y += dx * 0.008
    rotationRef.current.x = Math.max(-1.2, Math.min(1.2, rotationRef.current.x + dy * 0.008))
    drawRef.current?.()
  }
  const onPointerUp = () => { dragRef.current.active = false }
  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 0.2 : 0.08
    if (event.key === 'ArrowLeft') rotationRef.current.y -= step
    else if (event.key === 'ArrowRight') rotationRef.current.y += step
    else if (event.key === 'ArrowUp') rotationRef.current.x = Math.max(-1.2, rotationRef.current.x - step)
    else if (event.key === 'ArrowDown') rotationRef.current.x = Math.min(1.2, rotationRef.current.x + step)
    else return
    event.preventDefault()
    drawRef.current?.()
  }

  return <div className="orb-wrap">
    <div className="orb-stage" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} onKeyDown={onKeyDown} aria-label="Interactive abstract particle orb. Use arrow keys or drag to rotate." role="group" tabIndex={0}>
      <canvas className="orb-canvas" ref={canvasRef} aria-hidden="true" />
    </div>
    <div className="orb-controls"><span>Drag to rotate</span><button type="button" aria-pressed={paused} onClick={() => { pausedRef.current = !pausedRef.current; setPaused(pausedRef.current); drawRef.current?.() }}>{paused ? '▶ Play' : 'Ⅱ Pause'}</button><button type="button" onClick={() => { rotationRef.current = { x: 0.32, y: -0.45 }; drawRef.current?.() }}>↻ Reset</button></div>
  </div>
}
