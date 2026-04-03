'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Phone, Mail, MessageCircle } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-indigo-600 to-emerald-500">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Get Free Legal Consultation Today!
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Take advantage of our 50% discount on all cases. Your justice is our priority.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105"
            >
              Book Free Consultation
            </Link>
            <Link
              href="tel:+911234567890"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition flex items-center gap-2"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </Link>
          </div>
          
          <div className="mt-8 flex justify-center gap-6 text-white">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              <span>support@kklegal.com</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}