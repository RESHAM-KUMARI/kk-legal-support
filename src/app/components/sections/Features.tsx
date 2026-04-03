'use client'
import { Clock, Shield, Users, Award, BadgePercent, Headphones, CheckCircle } from 'lucide-react'

const features = [
  { 
    icon: BadgePercent, 
    title: "50% Discount", 
    description: "On all legal cases - both women and men get equal benefits",
    highlight: true
  },
  { 
    icon: Headphones, 
    title: "Free Consultation", 
    description: "Initial consultation absolutely free with expert lawyers",
    highlight: false
  },
  { 
    icon: Clock, 
    title: "24/7 Support", 
    description: "Round-the-clock legal assistance whenever you need",
    highlight: false
  },
  { 
    icon: Shield, 
    title: "Expert Lawyers", 
    description: "Highly experienced legal professionals with proven track record",
    highlight: false
  },
  { 
    icon: Users, 
    title: "Gender Equality", 
    description: "Equal support and representation for women and men",
    highlight: false
  },
  { 
    icon: Award, 
    title: "Trusted Service", 
    description: "5000+ successful cases handled with 98% success rate",
    highlight: false
  }
]

export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose KK Legal Support?
          </h2>
          <p className="text-xl text-gray-700">
            Making quality legal support accessible and affordable for everyone
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`text-center p-8 rounded-2xl transition-all duration-300 ${
                feature.highlight 
                  ? 'bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 shadow-md' 
                  : 'bg-gray-50 hover:shadow-lg border border-gray-200'
              }`}
            >
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-5 ${
                feature.highlight 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-indigo-100 text-indigo-700'
              }`}>
                <feature.icon className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-700 leading-relaxed">{feature.description}</p>
              {feature.highlight && (
                <div className="mt-4 inline-flex items-center gap-2 text-indigo-700 font-semibold">
                  <CheckCircle className="h-5 w-5" />
                  <span>Limited Period Offer</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}