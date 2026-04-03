'use client'
import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'

const advocates = [
  {
    name: "Adv. Priya Sharma",
    role: "Family Law Expert",
    rating: 4.9,
    cases: "500+",
    description: "Expert in family law with 15+ years of experience."
  },
  {
    name: "Adv. Rajesh Kumar",
    role: "Criminal Law Expert",
    rating: 4.8,
    cases: "400+",
    description: "Specialized in criminal defense."
  },
  {
    name: "Adv. Neha Gupta",
    role: "Corporate Lawyer",
    rating: 4.9,
    cases: "300+",
    description: "Corporate law expert for businesses."
  }
]

export default function AdvocateSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Advocates</h2>
          <p className="text-gray-600">Meet our experienced legal team</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {advocates.map((advocate, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-6 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-800 text-xl font-bold mx-auto mb-4">
                {advocate.name.charAt(0)}
              </div>
              <h3 className="font-semibold text-gray-900">{advocate.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{advocate.role}</p>
              <div className="flex justify-center items-center gap-2 text-sm text-gray-600 mb-3">
                <div className="flex items-center">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="ml-1">{advocate.rating}</span>
                </div>
                <span>•</span>
                <span>{advocate.cases} cases</span>
              </div>
              <p className="text-sm text-gray-600">{advocate.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/advocates" className="text-gray-700 hover:text-gray-900 font-medium">
            View All →
          </Link>
        </div>
      </div>
    </section>
  )
}