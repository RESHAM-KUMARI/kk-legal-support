'use client'
import Link from 'next/link'
import { Phone, Mail, MessageCircle, ArrowRight, Calendar } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-20 bg-indigo-50">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-indigo-100 px-4 py-2 rounded-full mb-6">
            <span className="text-indigo-700 font-semibold text-sm">Limited Period Offer</span>
          </div>
          
          {/* Heading */}
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Need Legal Help?
          </h2>
          
          {/* Description */}
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Get <span className="font-bold text-indigo-600">FREE consultation</span> today and save{' '}
            <span className="font-bold text-indigo-600">50%</span> on your case.
            <br />
            Your justice is our priority.
          </p>
          
          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-all shadow-md"
            >
              <Calendar className="h-5 w-5" />
              Book Free Consultation
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="tel:+911234567890"
              className="inline-flex items-center gap-2 border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-all"
            >
              <Phone className="h-5 w-5" />
              Call Now: +91 1234567890
            </Link>
          </div>
          
          {/* Support Info */}
          <div className="mt-10 pt-6 border-t border-indigo-100 flex flex-wrap justify-center gap-6 text-gray-600">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-indigo-500" />
              <span className="font-medium">24/7 Emergency Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-indigo-500" />
              <span className="font-medium">support@kklegal.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}