"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import AnimatedIcon from "./AnimatedIcon"

interface Testimonial {
  rating: number
  quote: string
  author: string
}

interface TestimonialSliderProps {
  testimonials: Testimonial[]
}

export default function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Duplicate testimonials for seamless loop
  const extendedTestimonials = [...testimonials, ...testimonials, ...testimonials]

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = prevIndex + 1
        // Reset to beginning when we reach the end of first set
        if (nextIndex >= testimonials.length) {
          return 0
        }
        return nextIndex
      })
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, testimonials.length])

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => {
      if (prevIndex === 0) {
        return testimonials.length - 1
      }
      return prevIndex - 1
    })
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => {
      if (prevIndex >= testimonials.length - 1) {
        return 0
      }
      return prevIndex + 1
    })
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  return (
    <div
      className="relative overflow-hidden testimonial-slider"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Slider Container */}
      <div className="relative h-64 md:h-56">
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
            width: `${extendedTestimonials.length * 100}%`,
          }}
        >
          {extendedTestimonials.map((testimonial, index) => (
            <div key={index} className="w-full flex-shrink-0 px-4">
              <Card className="bg-gradient-to-br from-cream/80 to-light-green/60 border-none shadow-md hover:shadow-lg transition-all duration-300 h-full">
                <CardContent className="p-6 space-y-4 h-full flex flex-col justify-between">
                  {/* Star Rating */}
                  <div className="flex justify-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <AnimatedIcon key={i} delay={i * 50} animation="zoom-in">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      </AnimatedIcon>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-dark-gray italic text-center text-sm md:text-base leading-relaxed flex-1 flex items-center justify-center">
                    "{testimonial.quote}"
                  </p>

                  {/* Author */}
                  <p className="text-sm font-semibold text-dark-gray text-center">{testimonial.author}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="sm"
        onClick={goToPrevious}
        className="slider-nav-button slider-nav-left"
        aria-label="Previous testimonial"
      >
        <ChevronLeft className="w-5 h-5 text-primary-blue" aria-hidden="true" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={goToNext}
        className="slider-nav-button slider-nav-right"
        aria-label="Next testimonial"
      >
        <ChevronRight className="w-5 h-5 text-primary-blue" aria-hidden="true" />
      </Button>

      {/* Pagination Dots */}
      <div className="pagination-dots">
        {testimonials.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goToSlide(index)}
            className={`pagination-dot ${index === currentIndex ? "active" : ""}`}
            aria-label={`Go to testimonial ${index + 1}`}
            aria-current={index === currentIndex ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  )
}
