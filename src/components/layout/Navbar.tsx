'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Scale } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Cases', href: '/cases' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
   <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo - SVG directly in component */}
          <Link href="/" className="flex items-center z-50 group">
            <div className="w-10 h-10 md:w-12 md:h-12 transition-transform duration-300 group-hover:scale-105">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="50" cy="50" r="48" fill="#4F46E5" opacity="0.1"/>
                <rect x="25" y="40" width="50" height="4" rx="2" fill="#4F46E5"/>
                <path d="M25 40 L20 30 L30 30 Z" fill="#4F46E5"/>
                <line x1="25" y1="40" x2="25" y2="50" stroke="#4F46E5" strokeWidth="3"/>
                <path d="M18 50 L32 50 L29 57 L21 57 Z" fill="#4F46E5" opacity="0.8"/>
                <path d="M75 40 L80 30 L70 30 Z" fill="#7C3AED"/>
                <line x1="75" y1="40" x2="75" y2="50" stroke="#7C3AED" strokeWidth="3"/>
                <path d="M68 50 L82 50 L79 57 L71 57 Z" fill="#7C3AED" opacity="0.8"/>
                <circle cx="50" cy="40" r="3" fill="#4F46E5"/>
                <text x="50" y="82" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#4F46E5" fontFamily="Arial">KK</text>
              </svg>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Free Consultation
            </Link>
          </div>

          {/* Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden z-50 p-2 rounded-lg hover:bg-gray-100 transition"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Mobile Menu */}
            <div className="fixed top-0 right-0 h-full w-64 bg-white shadow-xl z-40 md:hidden">
              <div className="flex flex-col pt-20 px-6">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="py-3 text-gray-700 hover:text-indigo-600 font-medium border-b border-gray-100"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  className="mt-4 bg-indigo-600 text-white text-center px-4 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                  onClick={() => setIsOpen(false)}
                >
                  Free Consultation
                </Link>
              </div>
            </div>
          </>
        )}
      </nav>
    </header>
  )
}