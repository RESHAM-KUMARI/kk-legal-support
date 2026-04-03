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
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-1.5 rounded-full mb-4">
            <Users className="h-4 w-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-600">Our Legal Team</span>
          </div>
          <h2 className="text-4xl font-semibold text-gray-900 mb-4">
            Meet Our Expert Advocates
          </h2>
          <p className="text-lg text-gray-600">
            Experienced legal professionals committed to delivering justice and results
          </p>
        </div>

        {/* Advocates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advocates.map((advocate) => (
            <div 
              key={advocate.id} 
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-gray-300 transition-all duration-300"
            >
              <div className="p-8">
                {/* Avatar & Info */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gray-900 text-white rounded-xl flex items-center justify-center text-2xl font-semibold">
                      {advocate.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{advocate.name}</h3>
                      <p className="text-gray-600 text-sm">{advocate.title}</p>
                      <p className="text-gray-500 text-sm">{advocate.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 bg-green-50 px-3 py-1 rounded-lg">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold text-gray-900">{advocate.rating}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-[15px] leading-relaxed mb-8">
                  {advocate.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="text-center">
                    <Briefcase className="h-5 w-5 text-gray-400 mx-auto mb-1" />
                    <p className="text-xs text-gray-500">Experience</p>
                    <p className="text-sm font-medium text-gray-900">{advocate.experience}</p>
                  </div>
                  <div className="text-center">
                    <Award className="h-5 w-5 text-gray-400 mx-auto mb-1" />
                    <p className="text-xs text-gray-500">Cases</p>
                    <p className="text-sm font-medium text-gray-900">{advocate.cases}</p>
                  </div>
                  <div className="text-center">
                    <Calendar className="h-5 w-5 text-gray-400 mx-auto mb-1" />
                    <p className="text-xs text-gray-500">Availability</p>
                    <p className="text-sm font-medium text-gray-900">24/7</p>
                  </div>
                </div>

                {/* Specializations */}
                <div className="mb-8">
                  <p className="text-xs uppercase tracking-widest text-gray-500 font-medium mb-3">
                    Specializations
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {advocate.specialization.map((spec, idx) => (
                      <span 
                        key={idx} 
                        className="bg-gray-100 text-gray-700 text-xs px-4 py-1.5 rounded-full"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Education & Achievement */}
                <div className="space-y-2 text-sm mb-8">
                  <p className="text-gray-600">{advocate.education}</p>
                  <p className="text-gray-700 font-medium">{advocate.achievements}</p>
                </div>

                {/* Contact Buttons */}
                <div className="flex gap-3">
                  <a 
                    href={`tel:${advocate.phone}`} 
                    className="flex-1 bg-gray-900 hover:bg-black text-white text-center py-3 rounded-xl text-sm font-medium transition flex items-center justify-center gap-2"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                  <a 
                    href={`mailto:${advocate.email}`} 
                    className="flex-1 border border-gray-300 hover:border-gray-400 text-gray-700 text-center py-3 rounded-xl text-sm font-medium transition flex items-center justify-center gap-2"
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
        <div className="text-center mt-16">
          <Link
            href="/advocates"
            className="inline-flex items-center gap-2 bg-gray-900 text-white px-10 py-4 rounded-2xl font-semibold hover:bg-black transition-all"
          >
            View All Advocates
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="text-sm text-gray-500 mt-4">
            All advocates are highly experienced and verified professionals
          </p>
        </div>
      </div>
    </section>
  )
}