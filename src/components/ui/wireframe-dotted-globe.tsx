"use client"

import { useEffect, useRef, useState } from "react"
import * as d3 from "d3"

interface RotatingEarthProps {
  width?: number
  height?: number
  rotationSpeed?: number
  className?: string
  showControlsHint?: boolean
}

interface DotData {
  lng: number
  lat: number
  visible: boolean
}

interface GeoFeature {
  type: string
  properties?: {
    featurecla?: string
  }
  geometry: {
    type: "Polygon" | "MultiPolygon" | string
    coordinates: number[][][] | number[][][][]
  }
}

interface GeoFeatureCollection {
  type: "FeatureCollection"
  features: GeoFeature[]
}

export default function RotatingEarth({
  width = 800,
  height = 600,
  rotationSpeed = 0.22,
  className = "",
  showControlsHint = true,
}: RotatingEarthProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const context = canvas.getContext("2d")
    if (!context) return

    let isDisposed = false

    // Set up responsive dimensions
    const containerWidth = Math.max(260, Math.min(width, window.innerWidth - 32))
    const containerHeight = Math.max(260, Math.min(height, window.innerHeight - 160))
    const radius = Math.min(containerWidth, containerHeight) / 2.15

    const dpr = window.devicePixelRatio || 1
    canvas.width = containerWidth * dpr
    canvas.height = containerHeight * dpr
    canvas.style.width = `${containerWidth}px`
    canvas.style.height = `${containerHeight}px`
    context.scale(dpr, dpr)

    // Create projection and path generator for Canvas
    const projection = d3
      .geoOrthographic()
      .scale(radius)
      .translate([containerWidth / 2, containerHeight / 2])
      .clipAngle(90)

    const path = d3
      .geoPath()
      .projection(projection)
      .context(context)

    const pointInPolygon = (point: [number, number], polygon: number[][]): boolean => {
      const [x, y] = point
      let inside = false

      for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const [xi, yi] = polygon[i]
        const [xj, yj] = polygon[j]

        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
          inside = !inside
        }
      }

      return inside
    }

    const pointInFeature = (point: [number, number], feature: GeoFeature): boolean => {
      const { geometry } = feature

      if (geometry.type === "Polygon") {
        const coordinates = geometry.coordinates as number[][][]
        if (!pointInPolygon(point, coordinates[0])) {
          return false
        }
        for (let i = 1; i < coordinates.length; i++) {
          if (pointInPolygon(point, coordinates[i])) {
            return false
          }
        }
        return true
      }

      if (geometry.type === "MultiPolygon") {
        const multiCoordinates = geometry.coordinates as number[][][][]
        for (const polygon of multiCoordinates) {
          if (pointInPolygon(point, polygon[0])) {
            let inHole = false
            for (let i = 1; i < polygon.length; i++) {
              if (pointInPolygon(point, polygon[i])) {
                inHole = true
                break
              }
            }
            if (!inHole) {
              return true
            }
          }
        }
        return false
      }

      return false
    }

    const generateDotsInPolygon = (feature: GeoFeature, dotSpacing = 16) => {
      const dots: [number, number][] = []
      const bounds = d3.geoBounds(feature as unknown as d3.GeoPermissibleObjects)
      const [[minLng, minLat], [maxLng, maxLat]] = bounds

      const stepSize = dotSpacing * 0.08

      for (let lng = minLng; lng <= maxLng; lng += stepSize) {
        for (let lat = minLat; lat <= maxLat; lat += stepSize) {
          const point: [number, number] = [lng, lat]
          if (pointInFeature(point, feature)) {
            dots.push(point)
          }
        }
      }

      return dots
    }

    const allDots: DotData[] = []
    let landFeatures: GeoFeatureCollection | null = null

    const render = () => {
      context.clearRect(0, 0, containerWidth, containerHeight)

      const currentScale = projection.scale()
      const scaleFactor = currentScale / radius

      // Draw ocean (Neo-Brutalist obsidian globe background)
      context.beginPath()
      context.arc(containerWidth / 2, containerHeight / 2, currentScale, 0, 2 * Math.PI)
      context.fillStyle = "#1b1b23"
      context.fill()
      context.strokeStyle = "#fcf8ff"
      context.lineWidth = 2.5 * scaleFactor
      context.stroke()

      if (landFeatures) {
        // Draw graticule in subtle indigo tint
        const graticule = d3.geoGraticule()
        context.beginPath()
        path(graticule())
        context.strokeStyle = "#c0c1ff"
        context.lineWidth = 1 * scaleFactor
        context.globalAlpha = 0.25
        context.stroke()
        context.globalAlpha = 1

        // Draw crisp wireframe land outlines
        context.beginPath()
        landFeatures.features.forEach((feature) => {
          path(feature as unknown as d3.GeoPermissibleObjects)
        })
        context.strokeStyle = "#fcf8ff"
        context.lineWidth = 1.2 * scaleFactor
        context.stroke()

        // Draw halftone dots
        allDots.forEach((dot) => {
          const projected = projection([dot.lng, dot.lat])
          if (
            projected &&
            projected[0] >= 0 &&
            projected[0] <= containerWidth &&
            projected[1] >= 0 &&
            projected[1] <= containerHeight
          ) {
            context.beginPath()
            context.arc(projected[0], projected[1], 1.2 * scaleFactor, 0, 2 * Math.PI)
            context.fillStyle = "#fed01b"
            context.fill()
          }
        })
      }
    }

    const loadWorldData = async () => {
      try {
        setIsLoading(true)

        const response = await fetch(
          "https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json",
        )
        if (!response.ok) throw new Error("Failed to load land data")

        const data = (await response.json()) as GeoFeatureCollection
        if (isDisposed) return

        landFeatures = data

        landFeatures.features.forEach((feature) => {
          const dots = generateDotsInPolygon(feature, 16)
          dots.forEach(([lng, lat]) => {
            allDots.push({ lng, lat, visible: true })
          })
        })

        render()
        setIsLoading(false)
      } catch {
        if (isDisposed) return
        setError("Failed to load land map data")
        setIsLoading(false)
      }
    }

    // Set up rotation and interaction
    const rotation: [number, number] = [0, -15]
    projection.rotate(rotation)
    render()

    let autoRotate = true

    const rotate = () => {
      if (autoRotate) {
        rotation[0] += rotationSpeed
        projection.rotate(rotation)
        render()
      }
    }

    // Auto-rotation timer
    const rotationTimer = d3.timer(rotate)

    const handleMouseDown = (event: MouseEvent) => {
      autoRotate = false
      const startX = event.clientX
      const startY = event.clientY
      const startRotation: [number, number] = [...rotation]

      const handleMouseMove = (moveEvent: MouseEvent) => {
        const sensitivity = 0.5
        const dx = moveEvent.clientX - startX
        const dy = moveEvent.clientY - startY

        rotation[0] = startRotation[0] + dx * sensitivity
        rotation[1] = startRotation[1] - dy * sensitivity
        rotation[1] = Math.max(-90, Math.min(90, rotation[1]))

        projection.rotate(rotation)
        render()
      }

      const handleMouseUp = () => {
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)

        setTimeout(() => {
          autoRotate = true
        }, 10)
      }

      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      const scaleFactor = event.deltaY > 0 ? 0.9 : 1.1
      const newRadius = Math.max(radius * 0.5, Math.min(radius * 3, projection.scale() * scaleFactor))
      projection.scale(newRadius)
      render()
    }

    canvas.addEventListener("mousedown", handleMouseDown)
    canvas.addEventListener("wheel", handleWheel, { passive: false })

    // Load the world data
    loadWorldData()

    // Cleanup
    return () => {
      isDisposed = true
      rotationTimer.stop()
      canvas.removeEventListener("mousedown", handleMouseDown)
      canvas.removeEventListener("wheel", handleWheel)
    }
  }, [width, height, rotationSpeed])

  if (error) {
    return (
      <div
        className={`flex items-center justify-center bg-error-container border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] p-6 ${className}`}
      >
        <div className="text-center font-mono">
          <p className="text-on-error-container font-bold uppercase text-sm mb-1">
            [ ERR // GLOBE_FETCH_FAILED ]
          </p>
          <p className="text-on-error-container/80 text-xs">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative flex items-center justify-center bg-transparent ${className}`}>
      <canvas
        ref={canvasRef}
        className="block bg-transparent cursor-grab active:cursor-grabbing"
        style={{ maxWidth: "100%", height: "auto" }}
      />
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="font-code-label text-xs font-bold uppercase tracking-widest bg-secondary-container text-on-surface border-[2px] border-on-surface shadow-[4px_4px_0px_#1b1b23] px-3 py-1.5">
            RENDERING_GLOBE...
          </span>
        </div>
      )}
      {showControlsHint && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-code-sm text-[11px] font-bold uppercase tracking-wider bg-secondary-container text-on-surface border-[2px] border-on-surface shadow-[3px_3px_0px_#1b1b23] px-2.5 py-1 pointer-events-none select-none">
          Drag to rotate • Scroll to zoom
        </div>
      )}
    </div>
  )
}

