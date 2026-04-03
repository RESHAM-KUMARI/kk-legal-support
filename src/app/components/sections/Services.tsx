'use client'
import { Scale, Heart, Briefcase, Home, FileText, Users, Sparkles } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    icon: Scale,
    title: "Family Law",
    description: "Divorce, child custody, alimony, and domestic violence cases",
    discount: "50% OFF",
    color: "indigo"
  },
  {
    icon: Briefcase,
    title: "Corporate Law",
    description: "Business registration, contracts, and legal compliance",
    discount: "50% OFF",
    color: "blue"
  },
  {
    icon: Home,
    title: "Property Law",
    description: "Property disputes, registration, and inheritance cases",
    discount: "50% OFF",
    color: "purple"
  },
  {
    icon: FileText,
    title: "Criminal Law",
    description: "Legal representation for criminal cases and bail",
    discount: "50% OFF",
    color: "indigo"
  },
  {
    icon: Heart,
    title: "Women Support",
    description: "Specialized support for women's legal rights",
    discount: "Free",
    color: "pink"
  },
  {
    icon: Users,
    title: "Men Support",
    description: "Equal legal support for men's rights",
    discount: "Free",
    color: "emerald"
  }
]

const colorVariants = {
  indigo: "bg-indigo-50 text-indigo-600",
  blue: "bg-blue-50 text-blue-600",
  purple: "bg-purple-50 text-purple-600",
  pink: "bg-pink-50 text-pink-600",
  emerald: "bg-emerald-50 text-emerald-600"
}

export default function Services() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-50 px-4 py-1.5 rounded-full mb-4">
            <Sparkles className="h-4 w-4 text-indigo-600" />
            <span className="text-sm font-medium text-indigo-600">Our Expertise</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Legal Services We Offer
          </h2>
          <p className="text-xl text-gray-600">
            Professional legal assistance with <span className="font-semibold text-indigo-600">50% discount</span> on all cases
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 hover:border-indigo-100"
            >
              <div className={`inline-flex p-3 rounded-xl ${colorVariants[service.color as keyof typeof colorVariants]} mb-5`}>
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {service.discount}
                </span>
                <Link href="/contact" className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center gap-1">
                  Learn More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}