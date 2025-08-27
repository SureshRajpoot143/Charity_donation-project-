import React, { useState } from 'react'
import { CheckCircle } from 'lucide-react'
import DonationForm from '../components/Donation/DonationForm'
import { useAuth } from '../services/auth.jsx'

const Donate = () => {
  const [showSuccess, setShowSuccess] = useState(false)
  const { isAuthenticated } = useAuth()

  const handleDonationSuccess = () => {
    setShowSuccess(true)
    // Hide success message after 5 seconds
    setTimeout(() => {
      setShowSuccess(false)
    }, 5000)
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Message */}
        {showSuccess && (
          <div className="mb-8 mx-auto max-w-2xl">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600 mr-4" />
                <div>
                  <h3 className="text-lg font-semibold text-green-900">
                    Thank You for Your Donation!
                  </h3>
                  <p className="text-green-700 mt-1">
                    Your generous contribution has been received and will make a real difference 
                    in the lives of those who need it most. You'll receive a confirmation email shortly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Make a Donation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your generosity helps us provide essential healthcare services, medical equipment, 
            and support to rural communities. Choose how you'd like to contribute below.
          </p>
        </div>

        {/* Login Prompt for Non-authenticated Users */}
        {!isAuthenticated && (
          <div className="mb-8 mx-auto max-w-2xl">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">
                  Login Required
                </h3>
                <p className="text-blue-700 mb-4">
                  To make a donation and track your contribution history, please log in to your account 
                  or create a new one. It only takes a minute!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="btn-primary">
                    Login to Donate
                  </button>
                  <button className="btn-secondary">
                    Create Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Donation Form */}
        <DonationForm onSuccess={handleDonationSuccess} />

        {/* Information Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="card">
            <div className="p-6">
              <div className="text-primary-600 mb-4">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Secure Donations
              </h3>
              <p className="text-gray-600">
                All donations are processed securely and your personal information 
                is protected with industry-standard encryption.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="p-6">
              <div className="text-charity-600 mb-4">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Full Transparency
              </h3>
              <p className="text-gray-600">
                Track how your donations are used and see the direct impact 
                of your contributions in our regular updates and reports.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="p-6">
              <div className="text-green-600 mb-4">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Direct Impact
              </h3>
              <p className="text-gray-600">
                Your donations go directly to those in need, with minimal 
                administrative costs and maximum impact on rural communities.
              </p>
            </div>
          </div>
        </div>

        {/* Impact Preview */}
        <div className="mt-16 card bg-gradient-to-r from-gray-50 to-blue-50">
          <div className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Your Donation Impact
            </h3>
            <div className="grid md:grid-cols-5 gap-6">
              <div className="text-center">
                <div className="text-2xl mb-2">💰</div>
                <div className="font-semibold text-gray-900">₹1,000</div>
                <div className="text-sm text-gray-600">Funds basic medical supplies for 10 patients</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🩸</div>
                <div className="font-semibold text-gray-900">1 Unit</div>
                <div className="text-sm text-gray-600">Can save up to 3 lives in emergencies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">👕</div>
                <div className="font-semibold text-gray-900">10 Items</div>
                <div className="text-sm text-gray-600">Provides clothing for 2-3 families</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">💊</div>
                <div className="font-semibold text-gray-900">5 Packages</div>
                <div className="text-sm text-gray-600">Treats common ailments for 20+ patients</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🍽️</div>
                <div className="font-semibold text-gray-900">5 Packages</div>
                <div className="text-sm text-gray-600">Feeds a family of 4 for a week</div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Frequently Asked Questions
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Is my donation tax-deductible?
                </h4>
                <p className="text-gray-600">
                  Yes, RBMI Charity is a registered non-profit organization. 
                  You'll receive a tax-deductible receipt for your donation.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  How do I track my donation?
                </h4>
                <p className="text-gray-600">
                  Once logged in, you can view all your donations in your profile 
                  and receive regular updates on how they're being used.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Can I make anonymous donations?
                </h4>
                <p className="text-gray-600">
                  Absolutely! You can choose to make your donation anonymous 
                  when filling out the donation form.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  What happens to donated items?
                </h4>
                <p className="text-gray-600">
                  All donated items are carefully sorted, checked for quality, 
                  and distributed directly to families and medical facilities in need.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Donate
