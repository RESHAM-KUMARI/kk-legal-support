'use client'
import Link from 'next/link'
import { Phone, Mail, MessageCircle, ArrowRight, Calendar } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-24 bg-indigo-700">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Need Legal Help?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 leading-relaxed">
            Get <span className="font-bold text-white">FREE consultation</span> today and save{' '}
            <span className="font-bold text-white">50%</span> on your case.
            <br />
            Your justice is our priority.
          </p>
          
          <div className="flex flex-wrap justify-center gap-5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-indigo-700 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all hover:scale-105"
            >
              <Calendar className="h-5 w-5" />
              Book Free Consultation
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="tel:+911234567890"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
            >
              <Phone className="h-5 w-5" />
              Call Now: +91 1234567890
            </Link>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-indigo-100">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-white" />
              <span className="text-white font-medium">24/7 Emergency Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-white" />
              <span className="text-white font-medium">support@kklegal.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}