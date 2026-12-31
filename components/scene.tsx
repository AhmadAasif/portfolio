'use client'

import { useEffect, useRef } from 'react'

export default function Scene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let renderer: import('three').WebGLRenderer | undefined
    let frame = 0
    let disposeScene: (() => void) | undefined
    let active = true

    import('three').then((THREE) => {
      if (!active) return
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
        renderer.setSize(520, 520, false)
        renderer.outputColorSpace = THREE.SRGBColorSpace
        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50)
        camera.position.set(0, 0, 7.5)
        const form = new THREE.Group()
        scene.add(form)
        const geometry = new THREE.IcosahedronGeometry(1.42, 5)
        const material = new THREE.MeshPhysicalMaterial({ color: 0x416bce, metalness: 0.65, roughness: 0.22, clearcoat: 0.85, clearcoatRoughness: 0.16, flatShading: false })
        const core = new THREE.Mesh(geometry, material)
        form.add(core)
        const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x88aaff, transparent: true, opacity: 0.62 })
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.96, 0.012, 8, 160), ringMaterial)
        ring.rotation.set(0.8, 0.2, -0.25)
        form.add(ring)
        scene.add(new THREE.HemisphereLight(0xc9ddff, 0x111b3b, 2.1))
        const blueLight = new THREE.PointLight(0x608aff, 22, 9)
        blueLight.position.set(-2.8, 2.2, 3)
        scene.add(blueLight)
        const whiteLight = new THREE.PointLight(0xffffff, 13, 8)
        whiteLight.position.set(2.4, -1.8, 2)
        scene.add(whiteLight)
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const draw = () => {
          if (!active) return
          if (!reduced) {
            form.rotation.y += 0.0025
            form.rotation.x = Math.sin(performance.now() * 0.00035) * 0.09
            ring.rotation.z += 0.0006
          }
          renderer!.render(scene, camera)
          if (!reduced) frame = requestAnimationFrame(draw)
        }
        draw()
        disposeScene = () => { cancelAnimationFrame(frame); geometry.dispose(); material.dispose(); ring.geometry.dispose(); ringMaterial.dispose(); renderer?.dispose() }
      } catch { canvas.style.display = 'none' }
    })

    return () => { active = false; disposeScene?.(); if (renderer) renderer.dispose() }
  }, [])

  return <canvas className="scene-canvas" ref={canvasRef} aria-hidden="true" />
}
