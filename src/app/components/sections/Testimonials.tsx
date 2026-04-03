'use client'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  { 
    name: "Priya Sharma", 
    role: "Family Law Client",
    text: "KK Legal Support helped me through my divorce case. Their professional approach and 50% discount made it affordable. Highly recommended!", 
    rating: 5 
  },
  { 
    name: "Rajesh Kumar", 
    role: "Corporate Client",
    text: "Excellent support from the team. They handled my business legal matters efficiently. Free consultation was very helpful.", 
    rating: 5 
  },
  { 
    name: "Neha Gupta", 
    role: "Property Client",
    text: "Best legal support team! They helped me win my property dispute case. The 50% discount was a blessing for me.", 
    rating: 5 
  }
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-700">
            Trusted by over 5000+ satisfied clients across India
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300">
              <Quote className="h-10 w-10 text-indigo-200 mb-4" />
              <p className="text-gray-800 mb-6 leading-relaxed text-lg">"{t.text}"</p>
              <div className="flex mb-3">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div>
                <p className="font-bold text-gray-900 text-lg">{t.name}</p>
                <p className="text-gray-600">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}