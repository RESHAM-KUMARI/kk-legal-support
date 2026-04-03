'use client'
import { Scale, Heart, Briefcase, Home, FileText, Users, Sparkles, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    icon: Scale,
    title: "Family Law",
    description: "Divorce, child custody, alimony, and domestic violence cases with expert guidance.",
    discount: "50% OFF",
    bg: "bg-indigo-50",
    textColor: "text-indigo-700"
  },
  {
    icon: Briefcase,
    title: "Corporate Law",
    description: "Business registration, contracts, legal compliance, and corporate disputes.",
    discount: "50% OFF",
    bg: "bg-blue-50",
    textColor: "text-blue-700"
  },
  {
    icon: Home,
    title: "Property Law",
    description: "Property disputes, registration, inheritance cases, and land issues.",
    discount: "50% OFF",
    bg: "bg-purple-50",
    textColor: "text-purple-700"
  },
  {
    icon: FileText,
    title: "Criminal Law",
    description: "Legal representation for criminal cases, bail applications, and appeals.",
    discount: "50% OFF",
    bg: "bg-indigo-50",
    textColor: "text-indigo-700"
  },
  {
    icon: Heart,
    title: "Women Support",
    description: "Specialized legal support for women's rights, harassment, and domestic issues.",
    discount: "FREE Consult",
    bg: "bg-pink-50",
    textColor: "text-pink-700"
  },
  {
    icon: Users,
    title: "Men Support",
    description: "Equal legal support for men's rights, false cases, and family matters.",
    discount: "FREE Consult",
    bg: "bg-emerald-50",
    textColor: "text-emerald-700"
  }
]

export default function Services() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-100 px-4 py-2 rounded-full mb-4">
            <Sparkles className="h-4 w-4 text-indigo-700" />
            <span className="text-sm font-semibold text-indigo-700">Our Legal Services</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Comprehensive Legal Support
          </h2>
          <p className="text-xl text-gray-700">
            Professional legal assistance with <span className="font-bold text-indigo-600">50% discount</span> on all cases
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 border border-gray-100"
            >
              <div className={`inline-flex p-3 rounded-xl ${service.bg} ${service.textColor} mb-5`}>
                <service.icon className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-700 mb-5 leading-relaxed">{service.description}</p>
              <div className="flex items-center justify-between pt-2">
                <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-bold ${
                  service.discount === "FREE Consult" 
                    ? "bg-emerald-100 text-emerald-700" 
                    : "bg-indigo-100 text-indigo-700"
                }`}>
                  {service.discount}
                </span>
                <Link href="/contact" className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1">
                  Enquire Now <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}