'use client'
import Link from 'next/link'
import { Users, ArrowRight, Star, Briefcase, GraduationCap, Phone, Mail } from 'lucide-react'

const advocates = [
  {
    id: 1,
    name: "Adv. Priya Sharma",
    role: "Senior Advocate - Family Law",
    experience: "15+ Years",
    cases: "500+",
    rating: 4.9,
    specialization: ["Family Law", "Divorce Cases"],
    phone: "+91 98765 43210",
    email: "priya@kklegal.com",
    description: "Expert in family law with 15+ years of experience."
  },
  {
    id: 2,
    name: "Adv. Rajesh Kumar",
    role: "Senior Advocate - Criminal Law",
    experience: "12+ Years",
    cases: "400+",
    rating: 4.8,
    specialization: ["Criminal Law", "Bail Applications"],
    phone: "+91 98765 43211",
    email: "rajesh@kklegal.com",
    description: "Specialized in criminal defense with 400+ successful cases."
  },
  {
    id: 3,
    name: "Adv. Neha Gupta",
    role: "Corporate Lawyer",
    experience: "10+ Years",
    cases: "300+",
    rating: 4.9,
    specialization: ["Corporate Law", "Contracts"],
    phone: "+91 98765 43212",
    email: "neha@kklegal.com",
    description: "Corporate law expert for businesses and contracts."
  }
]

export default function AdvocateSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-indigo-100 px-4 py-2 rounded-full mb-4">
            <Users className="h-4 w-4 text-indigo-600" />
            <span className="text-sm font-semibold text-indigo-600">Our Legal Experts</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Meet Our Advocates
          </h2>
          <p className="text-xl text-gray-600">
            Experienced legal professionals ready to help you
          </p>
        </div>

        {/* Advocates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {advocates.map((advocate) => (
            <div key={advocate.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-6">
              {/* Avatar */}
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">
                {advocate.name.charAt(0)}
              </div>
              
              {/* Info */}
              <h3 className="text-xl font-bold text-gray-900 mb-1">{advocate.name}</h3>
              <p className="text-indigo-600 font-semibold text-sm mb-3">{advocate.role}</p>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold ml-1">{advocate.rating}</span>
                </div>
                <span className="text-gray-300">|</span>
                <span className="text-sm text-gray-600">{advocate.experience}</span>
                <span className="text-gray-300">|</span>
                <span className="text-sm text-gray-600">{advocate.cases} cases</span>
              </div>
              
              {/* Description */}
              <p className="text-gray-600 text-sm mb-4">{advocate.description}</p>
              
              {/* Specializations */}
              <div className="flex flex-wrap gap-2 mb-4">
                {advocate.specialization.map((spec, idx) => (
                  <span key={idx} className="bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                    {spec}
                  </span>
                ))}
              </div>
              
              {/* Contact Buttons */}
              <div className="flex gap-2">
                <a href={`tel:${advocate.phone}`} className="flex-1 bg-indigo-600 text-white text-center px-3 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-1">
                  <Phone className="h-3 w-3" />
                  Call
                </a>
                <a href={`mailto:${advocate.email}`} className="flex-1 border border-indigo-600 text-indigo-600 text-center px-3 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-50 transition flex items-center justify-center gap-1">
                  <Mail className="h-3 w-3" />
                  Email
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            href="/advocates"
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            View All Advocates
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}