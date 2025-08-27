import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, ArrowRight, CheckCircle, Users, Target, Award } from 'lucide-react'
import ImpactStats from '../components/Showcase/ImpactStats'
import SuccessStories from '../components/Showcase/SuccessStories'
import { useAuth } from '../services/auth.jsx'

const Home = () => {
  const { isAuthenticated } = useAuth()

  const features = [
    {
      icon: Heart,
      title: 'Multiple Donation Types',
      description: 'Donate money, blood, clothes, medicines, or food - every contribution matters'
    },
    {
      icon: Users,
      title: 'Community Impact',
      description: 'Join thousands of donors making a real difference in rural communities'
    },
    {
      icon: Target,
      title: 'Transparent Process',
      description: 'Track your donations and see exactly how they are making an impact'
    },
    {
      icon: Award,
      title: 'Proven Results',
      description: 'Over 15 completed projects and 5000+ lives impacted through your support'
    }
  ]

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-charity-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Transforming Lives Through
                <span className="text-primary-600"> Rural Healthcare</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                RBMI Charity is dedicated to improving basic medical infrastructure 
                in rural communities. Your donations of money, blood, clothes, 
                medicines, and food create lasting change where it's needed most.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/donate" className="btn-charity text-lg px-8 py-3">
                  Donate Now
                  <Heart className="ml-2 h-5 w-5" />
                </Link>
                <Link to="/about" className="btn-secondary text-lg px-8 py-3">
                  Learn More
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Rural healthcare workers helping community"
                className="rounded-2xl shadow-2xl"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                }}
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-4">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 bg-primary-500 rounded-full border-2 border-white"></div>
                    <div className="w-8 h-8 bg-charity-500 rounded-full border-2 border-white"></div>
                    <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">1250+ Donors</div>
                    <div className="text-sm text-gray-600">Actively helping</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose RBMI Charity?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We make it easy and transparent for you to contribute to rural healthcare 
              while ensuring maximum impact for every donation.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="card hover:shadow-lg transition-shadow duration-200">
                  <div className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-full mb-4">
                      <Icon className="h-6 w-6 text-primary-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quick Donation Types */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ways to Contribute
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every type of donation makes a difference. Choose how you'd like to help.
            </p>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            {[
              { type: 'money', icon: '💰', title: 'Money', desc: 'Fund medical equipment and infrastructure' },
              { type: 'blood', icon: '🩸', title: 'Blood', desc: 'Save lives through blood donations' },
              { type: 'clothes', icon: '👕', title: 'Clothes', desc: 'Provide warmth and dignity' },
              { type: 'medicines', icon: '💊', title: 'Medicines', desc: 'Essential healthcare supplies' },
              { type: 'food', icon: '🍽️', title: 'Food', desc: 'Nutritious meals for families' }
            ].map((item, index) => (
              <Link
                key={index}
                to="/donate"
                className="card hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
              >
                <div className="p-6 text-center">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ImpactStats />
        </div>
      </section>

      {/* Recent Success Stories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SuccessStories />
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card bg-gradient-to-r from-primary-600 to-charity-600 text-white">
            <div className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Make a Difference?
              </h2>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Join our community of caring donors and help us bring healthcare 
                closer to those who need it most. Every contribution counts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {isAuthenticated ? (
                  <Link to="/donate" className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                    Make Your First Donation
                  </Link>
                ) : (
                  <>
                    <button className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                      Get Started
                    </button>
                    <Link to="/about" className="border border-white hover:bg-white hover:text-primary-600 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                      Learn More
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
