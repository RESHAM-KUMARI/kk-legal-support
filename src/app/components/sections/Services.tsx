'use client'
import { motion } from 'framer-motion'
import { 
  Scale, 
  Heart, 
  Briefcase, 
  Home, 
  FileText, 
  Users,
  BadgePercent 
} from 'lucide-react'

const services = [
  {
    icon: Scale,
    title: "Family Law",
    description: "Divorce, child custody, alimony, and domestic violence cases",
    discount: "50% OFF"
  },
  {
    icon: Briefcase,
    title: "Corporate Law",
    description: "Business registration, contracts, and legal compliance",
    discount: "50% OFF"
  },
  {
    icon: Home,
    title: "Property Law",
    description: "Property disputes, registration, and inheritance cases",
    discount: "50% OFF"
  },
  {
    icon: FileText,
    title: "Criminal Law",
    description: "Legal representation for criminal cases and bail",
    discount: "50% OFF"
  },
  {
    icon: Heart,
    title: "Women Support",
    description: "Specialized support for women's legal rights",
    discount: "Free Consultation"
  },
  {
    icon: Users,
    title: "Men Support",
    description: "Equal legal support for men's rights",
    discount: "Free Consultation"
  }
]

export default function Services() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Our Legal Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professional legal assistance with <span className="font-bold text-emerald-600">50% discount</span> on all cases
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
            >
              <service.icon className="h-12 w-12 text-indigo-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="inline-flex items-center bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold">
                <BadgePercent className="h-3 w-3 mr-1" />
                {service.discount}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}