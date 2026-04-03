'use client'
import Link from 'next/link'
import { Users, ArrowRight, Star, Phone, Mail, Briefcase, Calendar, Award } from 'lucide-react'

const advocates = [
  {
    id: 1,
    name: "Priya Sharma",
    title: "Senior Advocate",
    role: "Family Law Specialist",
    experience: "15+ Years",
    cases: "500+",
    rating: 4.9,
    specialization: ["Family Law", "Divorce", "Child Custody"],
    phone: "+91 98765 43210",
    email: "priya@kklegal.com",
    description: "Recognized as top family law advocate with exceptional track record in complex divorce and custody cases.",
    education: "LL.M - Delhi University",
    achievements: "Top 10 Family Lawyers 2024"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    title: "Senior Advocate",
    role: "Criminal Law Expert",
    experience: "12+ Years",
    cases: "400+",
    rating: 4.8,
    specialization: ["Criminal Law", "Bail", "Corporate Crime"],
    phone: "+91 98765 43211",
    email: "rajesh@kklegal.com",
    description: "Former public prosecutor with expertise in high-profile criminal cases and bail proceedings.",
    education: "LL.B - Mumbai University",
    achievements: "Criminal Law Expert Award 2023"
  },
  {
    id: 3,
    name: "Neha Gupta",
    title: "Corporate Counsel",
    role: "Business Law Expert",
    experience: "10+ Years",
    cases: "300+",
    rating: 4.9,
    specialization: ["Corporate Law", "Contracts", "Compliance"],
    phone: "+91 98765 43212",
    email: "neha@kklegal.com",
    description: "Trusted advisor for Fortune 500 companies, specializing in corporate governance and business litigation.",
    education: "LL.M - NLU Bangalore",
    achievements: "Young Achiever Award 2024"
  }
]

export default function AdvocateSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-full mb-4">
            <Users className="h-4 w-4 text-indigo-600" />
            <span className="text-sm font-medium text-indigo-600">Our Legal Team</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet Our Expert Advocates
          </h2>
          <p className="text-lg text-gray-600">
            Work with India's most experienced legal professionals who are committed to your success
          </p>
        </div>

        {/* Advocates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {advocates.map((advocate) => (
            <div 
              key={advocate.id} 
              className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Card Content */}
              <div className="p-8">
                {/* Header with Avatar and Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                      {advocate.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{advocate.name}</h3>
                      <p className="text-indigo-600 font-medium text-sm">{advocate.title}</p>
                      <p className="text-gray-500 text-sm">{advocate.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-lg">
                    <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-bold text-gray-900">{advocate.rating}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {advocate.description}
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <Briefcase className="h-4 w-4 text-indigo-500 mx-auto mb-1" />
                    <p className="text-xs text-gray-500">Experience</p>
                    <p className="text-sm font-semibold text-gray-900">{advocate.experience}</p>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <Award className="h-4 w-4 text-indigo-500 mx-auto mb-1" />
                    <p className="text-xs text-gray-500">Cases Won</p>
                    <p className="text-sm font-semibold text-gray-900">{advocate.cases}</p>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <Calendar className="h-4 w-4 text-indigo-500 mx-auto mb-1" />
                    <p className="text-xs text-gray-500">Available</p>
                    <p className="text-sm font-semibold text-gray-900">24/7</p>
                  </div>
                </div>

                {/* Specializations */}
                <div className="mb-6">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Specializations</p>
                  <div className="flex flex-wrap gap-2">
                    {advocate.specialization.map((spec, idx) => (
                      <span key={idx} className="bg-indigo-50 text-indigo-700 text-xs px-3 py-1 rounded-full font-medium">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Education & Achievement */}
                <div className="mb-6 space-y-2">
                  <div className="flex items-start gap-2">
                    <div className="w-1 h-1 bg-indigo-400 rounded-full mt-2"></div>
                    <p className="text-xs text-gray-600">{advocate.education}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1 h-1 bg-indigo-400 rounded-full mt-2"></div>
                    <p className="text-xs text-indigo-600 font-medium">{advocate.achievements}</p>
                  </div>
                </div>

                {/* Contact Buttons */}
                <div className="flex gap-3 pt-2 border-t border-gray-100">
                  <a 
                    href={`tel:${advocate.phone}`} 
                    className="flex-1 bg-gray-900 text-white text-center px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-800 transition flex items-center justify-center gap-2"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                  <a 
                    href={`mailto:${advocate.email}`} 
                    className="flex-1 border-2 border-gray-200 text-gray-700 text-center px-4 py-2.5 rounded-xl text-sm font-semibold hover:border-indigo-200 hover:bg-indigo-50 transition flex items-center justify-center gap-2"
                  >
                    <Mail className="h-4 w-4" />
                    Email
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            href="/advocates"
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg"
          >
            View All Advocates
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="text-sm text-gray-500 mt-4">
            All advocates are verified and have 10+ years of experience
          </p>
        </div>
      </div>
    </section>
  )
}