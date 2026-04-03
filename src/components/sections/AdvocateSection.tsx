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
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-white px-5 py-2 rounded-full shadow-sm mb-6">
            <Users className="h-5 w-5 text-slate-600" />
            <span className="text-sm font-medium text-slate-600">Our Legal Team</span>
          </div>
          
          <h2 className="text-4xl font-semibold text-slate-800 mb-4">
            Meet Our Expert Advocates
          </h2>
          <p className="text-lg text-slate-600">
            Dedicated legal professionals with years of experience serving clients with integrity
          </p>
        </div>

        {/* Advocates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advocates.map((advocate) => (
            <div 
              key={advocate.id} 
              className="bg-white rounded-3xl border border-slate-100 p-8 hover:border-slate-200 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              {/* Avatar & Rating */}
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-slate-100 text-slate-700 rounded-2xl flex items-center justify-center text-3xl font-semibold">
                    {advocate.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800">{advocate.name}</h3>
                    <p className="text-slate-600 text-sm">{advocate.title}</p>
                    <p className="text-slate-500 text-sm">{advocate.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-emerald-50 px-3 py-1 rounded-2xl">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-slate-700">{advocate.rating}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-600 leading-relaxed text-[15px] mb-8">
                {advocate.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <Briefcase className="h-5 w-5 text-slate-400 mx-auto mb-1.5" />
                  <p className="text-xs text-slate-500">Experience</p>
                  <p className="font-medium text-slate-700">{advocate.experience}</p>
                </div>
                <div className="text-center">
                  <Award className="h-5 w-5 text-slate-400 mx-auto mb-1.5" />
                  <p className="text-xs text-slate-500">Cases</p>
                  <p className="font-medium text-slate-700">{advocate.cases}</p>
                </div>
                <div className="text-center">
                  <Calendar className="h-5 w-5 text-slate-400 mx-auto mb-1.5" />
                  <p className="text-xs text-slate-500">Available</p>
                  <p className="font-medium text-slate-700">24/7</p>
                </div>
              </div>

              {/* Specializations */}
              <div className="mb-8">
                <p className="uppercase text-xs tracking-widest text-slate-500 font-medium mb-3">
                  Specializations
                </p>
                <div className="flex flex-wrap gap-2">
                  {advocate.specialization.map((spec, idx) => (
                    <span 
                      key={idx} 
                      className="bg-slate-100 text-slate-700 text-xs px-4 py-2 rounded-2xl font-medium"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Education & Achievement */}
              <div className="mb-8 space-y-1 text-sm">
                <p className="text-slate-600">{advocate.education}</p>
                <p className="text-emerald-700 font-medium">{advocate.achievements}</p>
              </div>

              {/* Contact Buttons */}
              <div className="flex gap-3">
                <a 
                  href={`tel:${advocate.phone}`} 
                  className="flex-1 bg-slate-700 hover:bg-slate-800 text-white py-3.5 rounded-2xl text-sm font-medium transition flex items-center justify-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
                <a 
                  href={`mailto:${advocate.email}`} 
                  className="flex-1 border border-slate-300 hover:bg-slate-50 text-slate-700 py-3.5 rounded-2xl text-sm font-medium transition flex items-center justify-center gap-2"
                >
                  <Mail className="h-4 w-4" />
                  Email
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <Link
            href="/advocates"
            className="inline-flex items-center gap-3 bg-slate-700 hover:bg-slate-800 text-white px-10 py-4 rounded-2xl font-medium text-lg transition-all"
          >
            View All Advocates
            <ArrowRight className="h-5 w-5" />
          </Link>
          <p className="text-sm text-slate-500 mt-4">
            All advocates are verified with 10+ years of experience
          </p>
        </div>
      </div>
    </section>
  )
}