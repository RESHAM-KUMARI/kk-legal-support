'use client'
import { motion } from 'framer-motion'
import { Clock, Shield, Users, Award, BadgePercent, Headphones } from 'lucide-react'

const features = [
  {
    icon: BadgePercent,
    title: "50% Discount",
    description: "On all legal cases for both women and men"
  },
  {
    icon: Headphones,
    title: "Free Consultation",
    description: "Initial consultation completely free of cost"
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock legal assistance"
  },
  {
    icon: Shield,
    title: "Expert Lawyers",
    description: "Highly experienced legal professionals"
  },
  {
    icon: Users,
    title: "Gender Equal",
    description: "Equal support for women and men"
  },
  {
    icon: Award,
    title: "Trusted Service",
    description: "5000+ successful cases handled"
  }
]

export default function Features() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Why Choose KK Legal Support?
          </h2>
          <p className="text-xl text-gray-600">
            We provide affordable and accessible legal support for everyone
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4">
                <feature.icon className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}