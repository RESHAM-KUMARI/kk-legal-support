'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Phone, Mail, Star, Briefcase, GraduationCap, Award } from 'lucide-react'

interface AdvocateCardProps {
  name: string
  role: string
  experience: string
  cases: string
  rating: number
  specialization: string[]
  education: string
  image?: string
  phone: string
  email: string
  description: string
}

export default function AdvocateCard({
  name,
  role,
  experience,
  cases,
  rating,
  specialization,
  education,
  image,
  phone,
  email,
  description
}: AdvocateCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="p-6">
        {/* Header with Image and Info */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {name.charAt(0)}
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900">{name}</h3>
            <p className="text-indigo-600 font-semibold text-sm">{role}</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-semibold ml-1">{rating}</span>
              </div>
              <span className="text-gray-300">|</span>
              <span className="text-sm text-gray-600">{experience}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">{description}</p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-gray-50 rounded-lg p-2 text-center">
            <Briefcase className="h-4 w-4 text-indigo-600 mx-auto mb-1" />
            <p className="text-xs text-gray-500">Cases Won</p>
            <p className="font-semibold text-gray-900">{cases}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-2 text-center">
            <GraduationCap className="h-4 w-4 text-indigo-600 mx-auto mb-1" />
            <p className="text-xs text-gray-500">Education</p>
            <p className="font-semibold text-gray-900 text-xs">{education.split(' ')[0]} {education.split(' ')[1]}</p>
          </div>
        </div>

        {/* Specializations */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-700 mb-2">Specializations:</p>
          <div className="flex flex-wrap gap-2">
            {specialization.map((spec, idx) => (
              <span key={idx} className="bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Contact Buttons */}
        <div className="flex gap-2">
          <Link
            href={`tel:${phone}`}
            className="flex-1 bg-indigo-600 text-white text-center px-3 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-1"
          >
            <Phone className="h-3 w-3" />
            Call
          </Link>
          <Link
            href={`mailto:${email}`}
            className="flex-1 border border-indigo-600 text-indigo-600 text-center px-3 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-50 transition flex items-center justify-center gap-1"
          >
            <Mail className="h-3 w-3" />
            Email
          </Link>
        </div>
      </div>
    </div>
  )
}