import React, { useState } from 'react'
import { Heart, Filter, Users } from 'lucide-react'
import DonationList from '../components/Donation/DonationList'
import ImpactStats from '../components/Showcase/ImpactStats'
import { useAuth } from '../services/auth.jsx'

const Donations = () => {
  const [showUserDonations, setShowUserDonations] = useState(false)
  const { user, isAuthenticated } = useAuth()

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Community Donations
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See the incredible generosity of our community and the impact we're making together. 
            Every donation, big or small, contributes to transforming lives in rural areas.
          </p>
        </div>

        {/* Filter Options */}
        <div className="mb-8">
          <div className="card">
            <div className="p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-2">
                  <Filter className="h-5 w-5 text-gray-400" />
                  <span className="font-medium text-gray-700">View Options:</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setShowUserDonations(false)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                      !showUserDonations
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Users className="h-4 w-4 inline mr-2" />
                    All Community Donations
                  </button>
                  {isAuthenticated && (
                    <button
                      onClick={() => setShowUserDonations(true)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                        showUserDonations
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <Heart className="h-4 w-4 inline mr-2" />
                      My Donations
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Community Impact Stats */}
        {!showUserDonations && (
          <div className="mb-12">
            <ImpactStats />
          </div>
        )}

        {/* User-specific message when viewing own donations */}
        {showUserDonations && isAuthenticated && (
          <div className="mb-8">
            <div className="card bg-gradient-to-r from-primary-50 to-charity-50">
              <div className="p-6 text-center">
                <Heart className="h-12 w-12 text-charity-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Your Generous Contributions
                </h3>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Thank you, {user.name}, for your continued support! Here's a record of all your donations 
                  and the impact you've made in rural communities.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Donations List */}
        <div className="mb-12">
          <DonationList
            userId={showUserDonations && isAuthenticated ? user.id : null}
            showDonor={!showUserDonations}
          />
        </div>

        {/* Call to Action */}
        <div className="card bg-gradient-to-r from-charity-600 to-primary-600 text-white">
          <div className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">
              Inspired by Our Community?
            </h3>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              Join thousands of donors who are making a real difference. 
              Your contribution, no matter the size, helps save lives and improve healthcare access.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                Make a Donation
              </button>
              <button className="border border-white hover:bg-white hover:text-primary-600 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                Learn About Our Impact
              </button>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="card">
            <div className="p-6 text-center">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Verified Impact</h3>
              <p className="text-gray-600 text-sm">
                Every donation is tracked and verified to ensure it reaches those who need it most.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="p-6 text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Community Driven</h3>
              <p className="text-gray-600 text-sm">
                Our platform is powered by generous individuals who care about rural healthcare.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="p-6 text-center">
              <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Quick Impact</h3>
              <p className="text-gray-600 text-sm">
                Donations are processed quickly and distributed to communities within days.
              </p>
            </div>
          </div>
        </div>

        {/* Login prompt for non-authenticated users wanting to see their donations */}
        {!isAuthenticated && (
          <div className="mt-12 card bg-blue-50 border border-blue-200">
            <div className="p-8 text-center">
              <h3 className="text-xl font-semibold text-blue-900 mb-4">
                Want to Track Your Donations?
              </h3>
              <p className="text-blue-700 mb-6">
                Create an account or log in to see your donation history, track impact, 
                and receive updates on how your contributions are making a difference.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary">
                  Login to View Your Donations
                </button>
                <button className="btn-secondary">
                  Create an Account
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Donations
