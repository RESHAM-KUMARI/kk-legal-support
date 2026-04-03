'use client'
import Link from 'next/link'
import { Scale, Users, Award, Heart, Shield, Target, CheckCircle, ArrowRight } from 'lucide-react'

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-4">About KK Legal Support</h1>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            Making justice accessible and affordable for everyone since 2015
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                At KK Legal Support, we believe that quality legal assistance should be accessible to everyone, 
                regardless of gender or financial status. Our mission is to provide professional legal support 
                with 50% discount on all cases, making justice affordable.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                We have helped over 5000+ clients win their cases with our expert legal team and compassionate approach.
              </p>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                  <span>5000+ Cases Won</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                  <span>98% Client Satisfaction</span>
                </div>
              </div>
            </div>
            <div className="bg-indigo-50 rounded-2xl p-8">
              <div className="text-center">
                <div className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-full text-2xl font-bold mb-4">
                  50% OFF
                </div>
                <p className="text-gray-700">On all legal cases for both women and men</p>
                <div className="mt-6">
                  <Link href="/contact" className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 inline-flex items-center gap-2">
                    Get Free Consultation <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex p-4 bg-indigo-100 rounded-full mb-4">
                <Shield className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Integrity</h3>
              <p className="text-gray-600">Honest and transparent legal advice</p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-4 bg-indigo-100 rounded-full mb-4">
                <Heart className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Compassion</h3>
              <p className="text-gray-600">Understanding client's emotional needs</p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-4 bg-indigo-100 rounded-full mb-4">
                <Target className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Excellence</h3>
              <p className="text-gray-600">Commitment to quality legal service</p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-4 bg-indigo-100 rounded-full mb-4">
                <Users className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Equality</h3>
              <p className="text-gray-600">Equal support for women and men</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <Award className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Expert Lawyers</h3>
              <p className="text-gray-600">Team of experienced legal professionals</p>
            </div>
            <div className="text-center p-6">
              <Scale className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Affordable Justice</h3>
              <p className="text-gray-600">50% discount on all legal cases</p>
            </div>
            <div className="text-center p-6">
              <Users className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
              <p className="text-gray-600">Round-the-clock legal assistance</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}