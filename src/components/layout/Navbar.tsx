'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, LogIn } from 'lucide-react'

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
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-indigo-100">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center z-50 group">
            <div className="w-14 h-14 md:w-20 md:h-20 transition-transform duration-300 group-hover:scale-105">
              <img 
                src="/logo/legal-logo.png" 
                alt="KK Legal Support"
                className="w-full h-full object-contain"
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-600 hover:text-indigo-600 font-medium transition-all duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Side Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Login Button */}
            <Link
              href="/login"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 hover:border-indigo-300 hover:text-indigo-600 transition-all duration-300 font-medium"
            >
              <LogIn className="h-4 w-4" />
              Login
            </Link>
            
            {/* Free Consultation Button */}
            <Link
              href="/contact"
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition-all duration-300 hover:shadow-md"
            >
              Free Consultation
            </Link>
          </div>

          {/* Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden z-50 p-2 rounded-lg hover:bg-gray-100 transition-all duration-300"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="h-6 w-6 text-gray-600" />
            ) : (
              <Menu className="h-6 w-6 text-gray-600" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />
            <div className="fixed top-0 right-0 h-full w-64 bg-white shadow-xl z-40 md:hidden">
              <div className="flex flex-col pt-20 px-6">
                {/* Mobile Logo */}
                <div className="flex justify-center mb-6 pb-4 border-b border-gray-100">
                  <img 
                    src="/logo/legal-logo.png" 
                    alt="KK Legal Support"
                    className="w-20 h-20 object-contain"
                  />
                </div>
                
                {/* Mobile Nav Items */}
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="py-3 text-gray-600 hover:text-indigo-600 font-medium border-b border-gray-100 transition-all duration-300 hover:translate-x-1"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {/* Mobile Login Button */}
                <Link
                  href="/login"
                  className="mt-4 flex items-center justify-center gap-2 border border-gray-300 text-gray-700 bg-white px-4 py-3 rounded-lg font-semibold hover:bg-gray-50 hover:border-indigo-300 hover:text-indigo-600 transition-all duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  <LogIn className="h-4 w-4" />
                  Login
                </Link>
                
                {/* Mobile Consultation Button */}
                <Link
                  href="/contact"
                  className="mt-3 bg-indigo-600 text-white text-center px-4 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-all duration-300"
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