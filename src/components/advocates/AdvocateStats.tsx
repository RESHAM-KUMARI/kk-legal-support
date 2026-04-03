'use client'
import { Users, Award, Briefcase, Calendar } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: "15+",
    label: "Expert Advocates",
    color: "indigo"
  },
  {
    icon: Award,
    value: "5000+",
    label: "Cases Won",
    color: "purple"
  },
  {
    icon: Briefcase,
    value: "20+",
    label: "Years Combined Experience",
    color: "blue"
  },
  {
    icon: Calendar,
    value: "24/7",
    label: "Legal Support",
    color: "green"
  }
]

export default function AdvocateStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="text-center p-4 bg-white rounded-xl shadow-md">
          <div className={`inline-flex p-3 bg-${stat.color}-100 rounded-full mb-3`}>
            <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
          </div>
          <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
          <div className="text-sm text-gray-600">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}