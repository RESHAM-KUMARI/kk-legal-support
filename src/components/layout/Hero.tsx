'use client'
import Link from 'next/link'
import Image from 'next/image'
import { Shield, Heart, Users, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/30 min-h-screen flex items-center">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm shadow-sm px-4 py-2 rounded-full">
              <Shield className="h-4 w-4 text-indigo-500" />
              <span className="text-sm font-medium text-gray-700">Trusted Legal Support Since 2015</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Justice For{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent">
                Everyone
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              Professional legal support with <span className="font-semibold text-emerald-600">free consultation</span> and 
              {' '}<span className="font-bold text-indigo-600">50% discount</span> on all cases for both women and men.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-3.5 rounded-xl hover:bg-indigo-700 transition-all hover:scale-105 shadow-lg hover:shadow-indigo-200"
              >
                Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-white text-indigo-600 px-8 py-3.5 rounded-xl hover:bg-gray-50 transition-all border border-indigo-200"
              >
                Our Services
              </Link>
            </div>
            
            <div className="flex gap-8 pt-4">
              <div className="flex items-center gap-2">
                <div className="bg-indigo-100 p-2 rounded-full">
                  <Users className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">5000+</div>
                  <div className="text-sm text-gray-500">Happy Clients</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-emerald-100 p-2 rounded-full">
                  <Heart className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">100%</div>
                  <div className="text-sm text-gray-500">Support</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Content - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/justice.png"
                alt="Legal Support"
                width={600}
                height={500}
                className="w-full h-auto object-cover"
                priority
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/20 to-transparent"></div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-500 text-white px-4 py-2 rounded-lg font-bold text-lg">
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