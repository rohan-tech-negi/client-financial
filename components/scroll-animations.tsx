"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface ScrollAnimationProps {
  children: React.ReactNode
  className?: string
  animation?: "fadeIn" | "slideUp" | "slideLeft" | "slideRight" | "scaleIn" | "bounceIn" | "rotateIn"
  delay?: number
  duration?: number
  threshold?: number
  once?: boolean
}

export function ScrollAnimation({
  children,
  className,
  animation = "fadeIn",
  delay = 0,
  duration = 0.8,
  threshold = 0.1,
  once = true,
}: ScrollAnimationProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && (!once || !hasAnimated)) {
          setTimeout(() => {
            setIsVisible(true)
            if (once) setHasAnimated(true)
          }, delay * 1000)
        } else if (!once && !entry.isIntersecting) {
          setIsVisible(false)
        }
      },
      { threshold },
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [delay, threshold, once, hasAnimated])

  const animationClasses = {
    fadeIn: isVisible ? "animate-fade-in" : "opacity-0",
    slideUp: isVisible ? "animate-slide-up" : "opacity-0 translate-y-8",
    slideLeft: isVisible ? "animate-slide-left" : "opacity-0 translate-x-8",
    slideRight: isVisible ? "animate-slide-right" : "opacity-0 -translate-x-8",
    scaleIn: isVisible ? "animate-scale-in" : "opacity-0 scale-95",
    bounceIn: isVisible ? "animate-bounce-in" : "opacity-0 scale-50",
    rotateIn: isVisible ? "animate-rotate-in" : "opacity-0 rotate-12 scale-95",
  }

  return (
    <div
      ref={elementRef}
      className={cn("transition-all ease-out", animationClasses[animation], className)}
      style={{ transitionDuration: `${duration}s` }}
    >
      {children}
    </div>
  )
}

interface StaggeredAnimationProps {
  children: React.ReactNode[]
  className?: string
  animation?: "fadeIn" | "slideUp" | "slideLeft" | "slideRight" | "scaleIn"
  staggerDelay?: number
  threshold?: number
}

export function StaggeredAnimation({
  children,
  className,
  animation = "slideUp",
  staggerDelay = 0.1,
  threshold = 0.1,
}: StaggeredAnimationProps) {
  return (
    <div className={className}>
      {children.map((child, index) => (
        <ScrollAnimation
          key={index}
          animation={animation}
          delay={index * staggerDelay}
          threshold={threshold}
          className="w-full"
        >
          {child}
        </ScrollAnimation>
      ))}
    </div>
  )
}

interface ParallaxProps {
  children: React.ReactNode
  className?: string
  speed?: number
  offset?: number
}

export function Parallax({ children, className, speed = 0.5, offset = 0 }: ParallaxProps) {
  const [scrollY, setScrollY] = useState(0)
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (elementRef.current) {
        const rect = elementRef.current.getBoundingClientRect()
        const scrolled = window.scrollY
        const rate = scrolled * -speed
        setScrollY(rate)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [speed])

  return (
    <div ref={elementRef} className={cn("relative", className)}>
      <div
        style={{
          transform: `translateY(${scrollY + offset}px)`,
        }}
        className="transition-transform duration-75 ease-out"
      >
        {children}
      </div>
    </div>
  )
}

interface CountUpProps {
  end: number
  duration?: number
  prefix?: string
  suffix?: string
  className?: string
}

export function CountUp({ end, duration = 2, prefix = "", suffix = "", className }: CountUpProps) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 },
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)

      setCount(Math.floor(progress * end))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, end, duration])

  return (
    <div ref={elementRef} className={className}>
      {prefix}
      {count}
      {suffix}
    </div>
  )
}
