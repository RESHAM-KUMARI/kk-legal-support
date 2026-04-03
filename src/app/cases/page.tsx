'use client'
import Link from 'next/link'
import { Briefcase, Home, FileText, Heart, Users, Scale, CheckCircle, ArrowRight, Clock } from 'lucide-react'

const caseTypes = [
  {
    icon: Scale,
    title: "Divorce Cases",
    description: "Mutual consent, contested divorce, and separation agreements",
    timeline: "3-6 months",
    success: "95%",
    discount: "50% OFF"
  },
  {
    icon: Home,
    title: "Property Disputes",
    description: "Land disputes, property inheritance, and ownership issues",
    timeline: "6-12 months",
    success: "90%",
    discount: "50% OFF"
  },
  {
    icon: Briefcase,
    title: "Business Disputes",
    description: "Partnership conflicts, contract breaches, and corporate issues",
    timeline: "4-8 months",
    success: "92%",
    discount: "50% OFF"
  },
  {
    icon: FileText,
    title: "Criminal Cases",
    description: "Bail, criminal defense, and legal representation",
    timeline: "3-9 months",
    success: "88%",
    discount: "50% OFF"
  },
  {
    icon: Heart,
    title: "Domestic Violence",
    description: "Protection orders, legal aid, and counseling support",
    timeline: "1-3 months",
    success: "96%",
    discount: "FREE"
  },
  {
    icon: Users,
    title: "False Cases Defense",
    description: "Legal defense against false allegations and cases",
    timeline: "2-5 months",
    success: "85%",
    discount: "50% OFF"
  }
]

export default function CasesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-4">Cases We Handle</h1>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            We specialize in various types of legal cases with high success rates
          </p>
        </div>
      </section>

      {/* Cases Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseTypes.map((case_, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 hover:shadow-xl transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-indigo-100 rounded-xl">
                    <case_.icon className="h-8 w-8 text-indigo-600" />
                  </div>
                  <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-bold">
                    {case_.discount}
                  </div>
                </div>
                
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{case_.title}</h2>
                <p className="text-gray-700 mb-4">{case_.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Timeline:</span>
                    <span className="font-semibold text-gray-900 flex items-center gap-1">
                      <Clock className="h-4 w-4" /> {case_.timeline}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Success Rate:</span>
                    <span className="font-bold text-emerald-600">{case_.success}</span>
                  </div>
                </div>
                
                <Link href="/contact" className="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2">
                  Discuss Your Case <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stats */}
      <section className="py-16 bg-indigo-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">5000+</div>
              <p className="text-gray-700">Cases Handled</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">92%</div>
              <p className="text-gray-700">Success Rate</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">1000+</div>
              <p className="text-gray-700">Happy Clients</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}