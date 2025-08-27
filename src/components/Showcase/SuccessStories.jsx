import React, { useState, useEffect } from 'react'
import { Calendar, ArrowRight, Heart } from 'lucide-react'
import { storyService } from '../../services/api'
import { formatDate } from '../../utils/helpers'

const SuccessStories = () => {
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStories()
  }, [])

  const fetchStories = async () => {
    try {
      const storiesData = await storyService.getStories()
      setStories(storiesData)
    } catch (error) {
      console.error('Failed to fetch stories:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-64 h-8 bg-gray-300 rounded mx-auto mb-2"></div>
          <div className="w-96 h-4 bg-gray-300 rounded mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="card animate-pulse">
              <div className="w-full h-48 bg-gray-300"></div>
              <div className="p-6">
                <div className="w-3/4 h-6 bg-gray-300 rounded mb-3"></div>
                <div className="space-y-2 mb-4">
                  <div className="w-full h-4 bg-gray-300 rounded"></div>
                  <div className="w-5/6 h-4 bg-gray-300 rounded"></div>
                  <div className="w-4/6 h-4 bg-gray-300 rounded"></div>
                </div>
                <div className="w-24 h-4 bg-gray-300 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Success Stories</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Every donation creates a ripple effect of positive change. 
          Here are some heartwarming stories from the communities we serve.
        </p>
      </div>

      {stories.length === 0 ? (
        <div className="text-center py-8">
          <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <div className="text-gray-500">No success stories available at the moment</div>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {stories.map((story) => (
            <div key={story.id} className="card hover:shadow-lg transition-shadow duration-200">
              <div className="relative overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-48 object-cover transition-transform duration-200 hover:scale-105"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                  }}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white bg-opacity-90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-gray-700">
                    Success Story
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                  {story.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {story.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-1" />
                    {formatDate(story.date)}
                  </div>
                  <button className="flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium transition-colors duration-200">
                    Read More
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Call to Action */}
      <div className="card bg-gradient-to-r from-primary-50 to-charity-50">
        <div className="p-8 text-center">
          <Heart className="h-12 w-12 text-charity-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Your Story Could Be Next
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Every donation, no matter the size, has the power to change lives. 
            Join our community of donors and help us create more success stories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-charity">
              Make a Donation
            </button>
            <button className="btn-secondary">
              Learn About Our Work
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SuccessStories
