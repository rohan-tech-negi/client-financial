"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

interface AnimatedIconProps {
  children: React.ReactNode
  className?: string
  delay?: number
  animation?: "fade-in" | "zoom-in" | "slide-up"
}

export default function AnimatedIcon({
  children,
  className = "",
  delay = 0,
  animation = "fade-in",
}: AnimatedIconProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
          }, delay)
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -20px 0px",
      },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [delay])

  const getAnimationClass = () => {
    switch (animation) {
      case "zoom-in":
        return isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"
      case "slide-up":
        return isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      default:
        return isVisible ? "opacity-100" : "opacity-0"
    }
  }

  return (
    <div ref={ref} className={`transition-all duration-700 ease-out ${getAnimationClass()} ${className}`}>
      {children}
    </div>
  )
}
