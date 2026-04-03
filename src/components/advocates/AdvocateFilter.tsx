'use client'

interface AdvocateFilterProps {
  specializations: string[]
  selectedFilter: string
  onFilterChange: (filter: string) => void
}

export default function AdvocateFilter({ specializations, selectedFilter, onFilterChange }: AdvocateFilterProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {specializations.map((spec) => (
        <button
          key={spec}
          onClick={() => onFilterChange(spec)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            selectedFilter === spec
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {spec === 'all' ? 'All Advocates' : spec}
        </button>
      ))}
    </div>
  )
}