"use client"

import React, { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"

interface CursorProps {
  size?: number
  global?: boolean
}

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, canvas, label'

export const Cursor: React.FC<CursorProps> = ({ size = 60, global = true }) => {
  const cursorRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const requestRef = useRef<number | undefined>(undefined)
  const previousPos = useRef({ x: -size, y: -size })
  const targetPos = useRef({ x: -size, y: -size })
  const currentScale = useRef(1)
  const targetScale = useRef(1)

  const [visible, setVisible] = useState(false)
  const [isFinePointer, setIsFinePointer] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(pointer: fine)").matches
      : false,
  )

  useEffect(() => {
    if (typeof window === "undefined") return

    const mediaQuery = window.matchMedia("(pointer: fine)")
    setIsFinePointer(mediaQuery.matches)

    const handleChange = (event: MediaQueryListEvent) => {
      setIsFinePointer(event.matches)
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  useEffect(() => {
    if (!isFinePointer) return

    if (global) {
      document.documentElement.classList.add("has-custom-cursor")
    }

    const container = global ? null : containerRef.current
    if (!global && !container) return

    const animate = () => {
      if (cursorRef.current) {
        const currentX = previousPos.current.x
        const currentY = previousPos.current.y
        const destX = targetPos.current.x - size / 2
        const destY = targetPos.current.y - size / 2

        const newX = currentX + (destX - currentX) * 0.2
        const newY = currentY + (destY - currentY) * 0.2
        currentScale.current += (targetScale.current - currentScale.current) * 0.2

        previousPos.current = { x: newX, y: newY }
        cursorRef.current.style.transform = `translate3d(${newX}px, ${newY}px, 0) scale(${currentScale.current})`
      }

      requestRef.current = requestAnimationFrame(animate)
    }

    const updateInteractiveScale = (target: EventTarget | null) => {
      if (target instanceof Element && target.closest(INTERACTIVE_SELECTOR)) {
        targetScale.current = 1.25
      } else {
        targetScale.current = 1
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      setVisible(true)
      updateInteractiveScale(e.target)

      if (global) {
        targetPos.current = { x: e.clientX, y: e.clientY }
      } else if (container) {
        const rect = container.getBoundingClientRect()
        targetPos.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        }
      }
    }

    const handleMouseDown = () => {
      targetScale.current = 0.85
    }

    const handleMouseUp = (e: MouseEvent) => {
      updateInteractiveScale(e.target)
    }

    const handleMouseEnter = () => {
      setVisible(true)
    }

    const handleMouseLeave = () => {
      setVisible(false)
      targetScale.current = 1
    }

    if (global) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true })
      window.addEventListener("mousedown", handleMouseDown)
      window.addEventListener("mouseup", handleMouseUp)
      document.documentElement.addEventListener("mouseenter", handleMouseEnter)
      document.documentElement.addEventListener("mouseleave", handleMouseLeave)
    } else if (container) {
      container.addEventListener("mousemove", handleMouseMove)
      container.addEventListener("mousedown", handleMouseDown)
      container.addEventListener("mouseup", handleMouseUp)
      container.addEventListener("mouseenter", handleMouseEnter)
      container.addEventListener("mouseleave", handleMouseLeave)
    }

    requestRef.current = requestAnimationFrame(animate)

    return () => {
      if (global) {
        document.documentElement.classList.remove("has-custom-cursor")
        window.removeEventListener("mousemove", handleMouseMove)
        window.removeEventListener("mousedown", handleMouseDown)
        window.removeEventListener("mouseup", handleMouseUp)
        document.documentElement.removeEventListener("mouseenter", handleMouseEnter)
        document.documentElement.removeEventListener("mouseleave", handleMouseLeave)
      } else if (container) {
        container.removeEventListener("mousemove", handleMouseMove)
        container.removeEventListener("mousedown", handleMouseDown)
        container.removeEventListener("mouseup", handleMouseUp)
        container.removeEventListener("mouseenter", handleMouseEnter)
        container.removeEventListener("mouseleave", handleMouseLeave)
      }
      if (requestRef.current !== undefined) {
        cancelAnimationFrame(requestRef.current)
      }
    }
  }, [size, global, isFinePointer])

  if (!isFinePointer) {
    return null
  }

  const cursorElement = (
    <div
      ref={cursorRef}
      className={`${
        global ? "fixed top-0 left-0 z-[99999]" : "absolute top-0 left-0 z-50"
      } pointer-events-none rounded-full bg-white mix-blend-difference transition-opacity duration-300 will-change-transform`}
      style={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
      }}
      aria-hidden="true"
    />
  )

  if (global) {
    return typeof document !== "undefined"
      ? createPortal(cursorElement, document.body)
      : null
  }

  return (
    <div ref={containerRef} className="absolute inset-0 cursor-none">
      {cursorElement}
    </div>
  )
}

export default Cursor

