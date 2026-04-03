'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Shield, Heart, Users } from 'lucide-react'

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-indigo-50 via-white to-emerald-50">
      <div className="container mx-auto px-4 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-6">
              <Shield className="h-4 w-4 mr-2" />
              <span className="text-sm font-semibold">Trusted Legal Support</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Justice For{' '}
              <span className="text-gradient">Everyone</span>
              <br />
              With 50% Discount
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Professional legal support for women and men. Free consultation and 
              <span className="font-bold text-emerald-600"> 50% discount</span> on all cases.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition transform hover:scale-105"
              >
                Free Consultation
              </Link>
              <Link
                href="/services"
                className="border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-lg hover:bg-indigo-50 transition"
              >
                Our Services
              </Link>
            </div>
            
            <div className="flex gap-8 mt-10">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-indigo-600" />
                <span>5000+ Clients</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-emerald-600" />
                <span>100% Support</span>
              </div>
            </div>
          </motion.div>
          
          {/* Right Content - Stats/Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <div className="text-center mb-6">
              <div className="inline-block bg-gradient-to-r from-indigo-600 to-emerald-500 text-white px-6 py-2 rounded-full text-2xl font-bold">
                50% OFF
              </div>
              <p className="mt-4 text-gray-600">On all legal cases</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span>Family Cases</span>
                <span className="text-emerald-600 font-bold">50% OFF</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span>Criminal Cases</span>
                <span className="text-emerald-600 font-bold">50% OFF</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span>Corporate Cases</span>
                <span className="text-emerald-600 font-bold">50% OFF</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span>Property Cases</span>
                <span className="text-emerald-600 font-bold">50% OFF</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}