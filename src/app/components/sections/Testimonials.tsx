'use client'
import { Star } from 'lucide-react'

const testimonials = [
  { name: "Priya Sharma", text: "KK Legal Support helped me with my case and the 50% discount made it affordable.", rating: 5 },
  { name: "Rajesh Kumar", text: "Excellent support and professional lawyers. Highly recommended!", rating: 5 },
  { name: "Neha Gupta", text: "Best legal support team. They helped me win my case with 50% discount.", rating: 5 }
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Client Testimonials</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex mb-2">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">"{t.text}"</p>
              <p className="font-semibold">- {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}