import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const images = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Medical Equipment Donation',
      description: 'New medical equipment installed at rural clinic'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Blood Donation Drive',
      description: 'Community blood donation camp in Maharashtra'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Winter Relief Distribution',
      description: 'Distributing warm clothes to families in need'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Medicine Distribution',
      description: 'Providing essential medicines to remote villages'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Food Package Distribution',
      description: 'Delivering nutritious food packages to families'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Community Health Check',
      description: 'Free health checkup camp for rural communities'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Children Health Program',
      description: 'Special healthcare program for children'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1494845859509-2ec49dc0f213?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Volunteer Training',
      description: 'Training volunteers for community outreach'
    }
  ]

  const openModal = (index) => {
    setSelectedImage(images[index])
    setCurrentIndex(index)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  const navigateImage = (direction) => {
    let newIndex
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % images.length
    } else {
      newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1
    }
    setCurrentIndex(newIndex)
    setSelectedImage(images[newIndex])
  }

  return (
    <div className="space-y-6">
      {/* <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Work in Action</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Take a look at the impact of your donations through these photos 
          from our various projects and community outreach programs.
        </p>
      </div> */}

      {/* Gallery Grid */}
      {/* <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <div
            key={image.id}
            className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
            onClick={() => openModal(index)}
          >
            <img
              src={image.src}
              alt={image.title}
              className="w-full h-40 object-cover transition-transform duration-200 group-hover:scale-105"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
              }}
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-200 flex items-end">
              <div className="p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                <h3 className="font-semibold text-sm mb-1">{image.title}</h3>
                <p className="text-xs opacity-90">{image.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div> */}

      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl w-full">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            >
              <X className="h-8 w-8" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={() => navigateImage('prev')}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10"
            >
              <ChevronLeft className="h-12 w-12" />
            </button>
            <button
              onClick={() => navigateImage('next')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10"
            >
              <ChevronRight className="h-12 w-12" />
            </button>

            {/* Image */}
            <div className="text-center">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-w-full max-h-[70vh] object-contain mx-auto"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                }}
              />
              <div className="mt-4 text-white">
                <h3 className="text-xl font-semibold mb-2">{selectedImage.title}</h3>
                <p className="text-gray-300">{selectedImage.description}</p>
                <div className="mt-2 text-sm text-gray-400">
                  {currentIndex + 1} of {images.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <div className="card bg-gradient-to-r from-blue-50 to-purple-50">
        {/* <div className="p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Be Part of Our Story
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Your donations help us create more moments like these. 
            Join us in making a lasting impact on rural communities.
          </p>
          <button className="btn-primary">
            Start Making a Difference
          </button>
        </div> */}
      </div>
    </div>
  )
}

export default Gallery
