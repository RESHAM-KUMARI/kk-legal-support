'use client'
import Link from 'next/link'
import { Scale, Heart, Briefcase, Home, FileText, Users, ArrowRight, CheckCircle, Phone, Mail } from 'lucide-react'

const servicesData = [
  {
    icon: Scale,
    title: "Family Law",
    description: "Expert legal assistance for divorce, child custody, alimony, domestic violence, and family disputes.",
    features: ["Divorce & Separation", "Child Custody", "Alimony & Maintenance", "Domestic Violence Cases"],
    discount: "50% OFF",
    price: "~~₹50,000~~ → ₹25,000"
  },
  {
    icon: Briefcase,
    title: "Corporate Law",
    description: "Complete legal solutions for businesses including registration, contracts, and compliance.",
    features: ["Business Registration", "Contract Drafting", "Legal Compliance", "Dispute Resolution"],
    discount: "50% OFF",
    price: "~~₹75,000~~ → ₹37,500"
  },
  {
    icon: Home,
    title: "Property Law",
    description: "Expert guidance for property disputes, registration, inheritance, and land issues.",
    features: ["Property Disputes", "Registration", "Inheritance Cases", "Land Issues"],
    discount: "50% OFF",
    price: "~~₹40,000~~ → ₹20,000"
  },
  {
    icon: FileText,
    title: "Criminal Law",
    description: "Strong legal representation for criminal cases, bail applications, and appeals.",
    features: ["Criminal Defense", "Bail Applications", "Legal Appeals", "Legal Notice"],
    discount: "50% OFF",
    price: "~~₹60,000~~ → ₹30,000"
  },
  {
    icon: Heart,
    title: "Women Support",
    description: "Specialized legal support for women's rights, harassment, and discrimination cases.",
    features: ["Women Rights", "Harassment Cases", "Dowry Cases", "Legal Awareness"],
    discount: "FREE Consultation",
    price: "Free Initial Consult"
  },
  {
    icon: Users,
    title: "Men Support",
    description: "Equal legal support for men's rights, false cases, and family matters.",
    features: ["Men Rights", "False Case Defense", "Paternity Issues", "Legal Support"],
    discount: "FREE Consultation",
    price: "Free Initial Consult"
  }
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-4">Our Legal Services</h1>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            Comprehensive legal support with 50% discount on all cases. 
            Free consultation for women and men.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {servicesData.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-indigo-100 rounded-xl">
                        <service.icon className="h-8 w-8 text-indigo-600" />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900">{service.title}</h2>
                    </div>
                    <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-bold">
                      {service.discount}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">{service.description}</p>
                  
                  <div className="mb-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Key Features:</h3>
                    <ul className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-emerald-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500">Special Price</p>
                        <p className="text-2xl font-bold text-indigo-600">{service.price}</p>
                      </div>
                      <Link 
                        href="/contact" 
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center gap-2"
                      >
                        Enquire Now <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-indigo-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Need Help Choosing?</h2>
          <p className="text-gray-700 mb-8">Talk to our legal experts for free guidance</p>
          <Link href="/contact" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 inline-flex items-center gap-2">
            Get Free Consultation <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  )
}