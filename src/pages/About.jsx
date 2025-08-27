import React from 'react'
import { Heart, Users, Target, Award, MapPin, Mail, Phone, CheckCircle } from 'lucide-react'
import Gallery from '../components/Showcase/Gallery'

const About = () => {
  const team = [
    {
      name: 'Dr. Priya Sharma',
      role: 'Founder & Medical Director',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Dr. Sharma has over 15 years of experience in rural healthcare and founded RBMI to bridge the healthcare gap in remote areas.'
    },
    {
      name: 'Rahul Patel',
      role: 'Operations Director',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Rahul manages our ground operations and ensures efficient distribution of donations to the communities that need them most.'
    },
    {
      name: 'Sneha Gupta',
      role: 'Community Outreach Manager',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Sneha works directly with rural communities to identify needs and coordinate healthcare programs and donation drives.'
    }
  ]

  const milestones = [
    {
      year: '2019',
      title: 'Foundation Established',
      description: 'RBMI Charity was founded with a mission to improve rural healthcare access.'
    },
    {
      year: '2020',
      title: 'First Mobile Clinic',
      description: 'Launched our first mobile medical unit serving 20 remote villages.'
    },
    {
      year: '2021',
      title: 'Blood Bank Initiative',
      description: 'Established rural blood collection centers, saving hundreds of lives.'
    },
    {
      year: '2022',
      title: '1000+ Families Helped',
      description: 'Reached milestone of supporting over 1000 families with medical care.'
    },
    {
      year: '2023',
      title: 'Digital Platform Launch',
      description: 'Launched online donation platform to expand our reach and transparency.'
    },
    {
      year: '2024',
      title: '5000+ Lives Impacted',
      description: 'Proud to have positively impacted over 5000 lives across rural India.'
    }
  ]

  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We believe every person deserves access to quality healthcare, regardless of their location or economic status.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We work hand-in-hand with local communities to understand their needs and deliver sustainable solutions.'
    },
    {
      icon: Target,
      title: 'Impact',
      description: 'Every donation and action we take is focused on creating measurable, lasting positive change.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in our operations, ensuring donations reach those who need them most.'
    }
  ]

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

        {/* Our Values */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do and help us stay focused on our mission.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="text-center">
                  <div className="bg-gray-50 p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-10 w-10 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our dedicated team combines medical expertise, operational excellence, 
              and deep community connections to make our mission possible.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card text-center">
                <div className="p-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
                    }}
                  />
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Our Journey */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From a small initiative to a platform that has impacted thousands of lives, 
              here are the key milestones in our journey.
            </p>
          </div>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="bg-primary-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-sm">
                    {milestone.year}
                  </div>
                </div>
                <div className="card flex-1">
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              </div>
            ))}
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
                  123 Charity Street<br />
                  Mumbai, Maharashtra 400001<br />
                  India
                </p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
                <p className="text-gray-600">
                  +91-9876543210<br />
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

        {/* Call to Action */}
        <div className="mt-16 card bg-gradient-to-r from-charity-600 to-primary-600 text-white">
          <div className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Join Our Mission</h3>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              Whether through donations, volunteering, or spreading awareness, 
              there are many ways you can help us improve rural healthcare access.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                Make a Donation
              </button>
              <button className="border border-white hover:bg-white hover:text-primary-600 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                Become a Volunteer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
