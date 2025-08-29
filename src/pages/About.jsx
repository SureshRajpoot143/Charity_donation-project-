import React from 'react'
import { Heart, Users, Target, Award, MapPin, Mail, Phone, CheckCircle } from 'lucide-react'
import Gallery from '../components/Showcase/Gallery'

const About = () => {
  
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            About RBMI Charity
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Rural Basic Medical Infrastructure (RBMI) Charity is dedicated to transforming 
            healthcare access in rural communities across India. Through community donations 
            and grassroots initiatives, we're building a healthier future for all.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="card">
            <div className="p-8">
              <div className="flex items-center mb-6">
                <div className="bg-primary-100 p-3 rounded-full">
                  <Target className="h-8 w-8 text-primary-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 ml-4">Our Mission</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To provide accessible, quality healthcare to rural communities by facilitating 
                donations of money, blood, medical supplies, clothing, and food. We believe that 
                healthcare is a fundamental right, not a privilege, and work tirelessly to eliminate 
                barriers that prevent rural populations from receiving the care they need.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="p-8">
              <div className="flex items-center mb-6">
                <div className="bg-charity-100 p-3 rounded-full">
                  <Heart className="h-8 w-8 text-charity-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 ml-4">Our Vision</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                A future where every rural community in India has access to basic medical 
                infrastructure, emergency healthcare services, and the support they need to 
                live healthy, dignified lives. We envision a network of caring donors and 
                volunteers united in the mission to eliminate healthcare inequality.
              </p>
            </div>
          </div>
        </div>

        

        {/* Photo Gallery */}
        <div className="mb-16">
          <Gallery />
        </div>

        {/* Impact Numbers */}
        <div className="mb-16 card bg-gradient-to-r from-primary-50 to-charity-50">
          <div className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Impact by Numbers</h2>
              <p className="text-gray-600">Real results from our community-driven approach to rural healthcare.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">125,000+</div>
                <div className="text-gray-600">Rupees Donated</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-charity-600 mb-2">850</div>
                <div className="text-gray-600">Blood Units Collected</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">5,000+</div>
                <div className="text-gray-600">Lives Impacted</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">15</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="card">
          <div className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
              <p className="text-gray-600">
                Have questions about our work or want to get involved? We'd love to hear from you.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Visit Us</h3>
                <p className="text-gray-600">
                  bareiily ,Near ITBP <br />
                  uttar pradesh,bareilly, 243001<br />
                  India
                </p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
                <p className="text-gray-600">
                  +91-7906622676<br />
                  Mon-Fri: 9AM-6PM<br />
                  Emergency: 24/7
                </p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Email Us</h3>
                <p className="text-gray-600">
                  contact@rbmicharity.org<br />
                  support@rbmicharity.org<br />
                  volunteer@rbmicharity.org
                </p>
              </div>
            </div>
          </div>
        </div>

        </div>
    </div>
  )
}

export default About
