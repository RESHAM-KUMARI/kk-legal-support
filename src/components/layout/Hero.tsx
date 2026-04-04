'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Shield, Heart, Users, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const carouselImages = [
  {
    src: '/images/justice.png',
    alt: 'Legal Support Professional',
  },
  {
    src: '/images/lawyers.png',
    alt: 'Expert Legal Team',
  },
  {
    src: '/images/courtroom..png',
    alt: 'Court Representation',
  },
]

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const goToPrevious = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? carouselImages.length - 1 : prevIndex - 1
    )
    setTimeout(() => setIsAnimating(false), 500)
  }

  const goToNext = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prevIndex) =>
      prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
    )
    setTimeout(() => setIsAnimating(false), 500)
  }

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      goToNext()
    }, 5000)
    return () => clearInterval(interval)
  }, [currentIndex])

  return (
    <section className="bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/30 min-h-screen flex items-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-100 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm shadow-sm px-4 py-2 rounded-full hover:shadow-md transition-all duration-300 group">
              <Shield className="h-4 w-4 text-indigo-500 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium text-gray-700">Trusted Legal Support Since 2015</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Justice For{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent hover:from-indigo-700 hover:to-purple-600 transition-all duration-500">
                Everyone
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              Professional legal support with <span className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">free consultation</span> and 
              {' '}<span className="font-bold text-indigo-600 hover:text-indigo-700 transition-colors">50% discount</span> on all cases for both women and men.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-3.5 rounded-xl hover:bg-indigo-700 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-indigo-200/50 active:scale-95"
              >
                Free Consultation
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 bg-white text-indigo-600 px-8 py-3.5 rounded-xl hover:bg-indigo-50 transition-all duration-300 border border-indigo-200 hover:border-indigo-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                Our Services
              </Link>
            </div>
            
            <div className="flex gap-8 pt-4">
              <div className="group flex items-center gap-2 hover:scale-105 transition-all duration-300 cursor-default">
                <div className="bg-indigo-100 p-2 rounded-full group-hover:bg-indigo-200 transition-colors">
                  <Users className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">5000+</div>
                  <div className="text-sm text-gray-500">Happy Clients</div>
                </div>
              </div>
              <div className="group flex items-center gap-2 hover:scale-105 transition-all duration-300 cursor-default">
                <div className="bg-emerald-100 p-2 rounded-full group-hover:bg-emerald-200 transition-colors">
                  <Heart className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">100%</div>
                  <div className="text-sm text-gray-500">Support</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Content - Carousel */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              {/* Carousel Images */}
              <div className="relative h-[400px] md:h-[500px] overflow-hidden">
                {carouselImages.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                      index === currentIndex
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 translate-x-full'
                    }`}
                    style={{
                      transform: `translateX(${(index - currentIndex) * 100}%)`,
                    }}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/30 via-transparent to-transparent"></div>
                  </div>
                ))}
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={goToPrevious}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5 text-indigo-600" />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5 text-indigo-600" />
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {carouselImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      if (!isAnimating) {
                        setIsAnimating(true)
                        setCurrentIndex(index)
                        setTimeout(() => setIsAnimating(false), 500)
                      }
                    }}
                    className={`transition-all duration-300 rounded-full ${
                      index === currentIndex
                        ? 'w-8 h-2 bg-indigo-600'
                        : 'w-2 h-2 bg-white/70 hover:bg-white'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 backdrop-blur-sm hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-default z-20">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-500 text-white px-4 py-2 rounded-lg font-bold text-lg animate-pulse">
                  50% OFF
                </div>
                <div>
                  <p className="text-sm text-gray-500">on all legal cases</p>
                  <p className="font-semibold text-gray-800">Limited Period</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}