'use client'
import { useState } from 'react'
import AdvocateCard from './AdvocateCard'

interface Advocate {
  id: number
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

interface AdvocateGridProps {
  advocates: Advocate[]
}

export default function AdvocateGrid({ advocates }: AdvocateGridProps) {
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Get unique specializations
  const specializations = ['all', ...new Set(advocates.flatMap(a => a.specialization))]

  // Filter advocates
  const filteredAdvocates = advocates.filter(advocate => {
    const matchesFilter = filter === 'all' || advocate.specialization.includes(filter)
    const matchesSearch = advocate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          advocate.role.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div>
      {/* Search and Filter */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search by name or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          
          {/* Filter Dropdown */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {specializations.map(spec => (
              <option key={spec} value={spec}>
                {spec === 'all' ? 'All Specializations' : spec}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Advocates Grid */}
      {filteredAdvocates.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No advocates found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAdvocates.map((advocate) => (
            <AdvocateCard key={advocate.id} {...advocate} />
          ))}
        </div>
      )}
    </div>
  )
}