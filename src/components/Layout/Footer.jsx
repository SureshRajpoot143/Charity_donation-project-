import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-8 w-8 text-charity-500" />
              <div>
                <span className="text-xl font-bold">RBMI Charity</span>
                <span className="text-sm text-gray-400 block leading-none">
                  Rural Basic Medical Infrastructure
                </span>
              </div>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Dedicated to improving healthcare access in rural communities through 
              donations of money, blood, clothes, medicines, and food. Every contribution 
              makes a difference in someone's life.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/RbmiGroupofInstitution/" className="text-gray-400 hover:text-white transition-colors duration-200">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://x.com/RBMIGroup" className="text-gray-400 hover:text-white transition-colors duration-200">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/rbmigroup/?hl=en" className="text-gray-400 hover:text-white transition-colors duration-200">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/donate" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Donate Now
                </Link>
              </li>
              <li>
                <Link to="/donations" className="text-gray-400 hover:text-white transition-colors duration-200">
                  View Donations
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors duration-200">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-charity-500" />
                <span className="text-gray-400">imssr1005@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-charity-500" />
                <span className="text-gray-400">+91-7906622676</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-charity-500 mt-0.5" />
                <span className="text-gray-400">
                   Bareilly - Badaun Rd, near ITBP, Turn, Bukhara, Bareilly, Uttar Pradesh 243001

                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} RBMI Charity. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
