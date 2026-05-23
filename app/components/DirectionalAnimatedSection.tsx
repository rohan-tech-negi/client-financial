"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

interface DirectionalAnimatedSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: "left" | "right" | "up"
}

export default function DirectionalAnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: DirectionalAnimatedSectionProps) {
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
        rootMargin: "0px 0px -50px 0px",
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
    if (!isVisible) {
      return "opacity-0"
    }

    switch (direction) {
      case "left":
        return "opacity-100 animate-fade-in-left"
      case "right":
        return "opacity-100 animate-fade-in-right"
      default:
        return "opacity-100 translate-y-0"
    }
  }

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${direction === "up" && !isVisible ? "opacity-0 translate-y-8" : ""} ${
        direction === "up" && isVisible ? "opacity-100 translate-y-0" : ""
      } ${direction !== "up" ? getAnimationClass() : ""} ${className}`}
    >
      {children}
    </div>
  )
}
