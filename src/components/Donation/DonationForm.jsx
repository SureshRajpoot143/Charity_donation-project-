import React, { useState } from 'react'
import { Heart, DollarSign, Droplets, Shirt, Pill, UtensilsCrossed, User, Eye, EyeOff, Calendar } from 'lucide-react'
import { useAuth } from '../../services/auth.jsx'
import { donationService } from '../../services/api'
import { getDonationTypeIcon } from '../../utils/helpers'

const DonationForm = ({ onSuccess }) => {
  const { user, isAuthenticated } = useAuth()
  const [formData, setFormData] = useState({
    type: 'money',
    amount: '',
    description: '',
    isAnonymous: false,
    metadata: {}
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const donationTypes = [
    { id: 'money', name: 'Money', icon: DollarSign, unit: 'INR', placeholder: 'Enter amount in rupees' },
    { id: 'blood', name: 'Blood', icon: Droplets, unit: 'Units', placeholder: 'Number of blood units' },
    { id: 'clothes', name: 'Clothes', icon: Shirt, unit: 'Items', placeholder: 'Number of clothing items' },
    { id: 'medicines', name: 'Medicines', icon: Pill, unit: 'Packages', placeholder: 'Number of medicine packages' },
    { id: 'food', name: 'Food', icon: UtensilsCrossed, unit: 'Packages', placeholder: 'Number of food packages' }
  ]

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleMetadataChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      metadata: {
        ...prev.metadata,
        [name]: value
      }
    }))
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.amount) {
      newErrors.amount = 'Amount is required'
    } else if (isNaN(formData.amount) || Number(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid positive number'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters'
    }

    // Type-specific validation
    if (formData.type === 'blood' && !formData.metadata.bloodType) {
      newErrors.bloodType = 'Blood type is required'
    }

    if (formData.type === 'clothes' && !formData.metadata.clothingCategory) {
      newErrors.clothingCategory = 'Clothing category is required'
    }

    if (formData.type === 'medicines') {
      if (!formData.metadata.medicineType) {
        newErrors.medicineType = 'Medicine type is required'
      }
      if (!formData.metadata.expiryDate) {
        newErrors.expiryDate = 'Expiry date is required'
      }
    }

    if (formData.type === 'food' && !formData.metadata.foodType) {
      newErrors.foodType = 'Food type is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!isAuthenticated) {
      setErrors({ general: 'Please login to make a donation' })
      return
    }

    if (!validateForm()) return

    setLoading(true)
    try {
      await donationService.createDonation({
        ...formData,
        userId: user.id,
        amount: Number(formData.amount)
      })
      
      // Reset form
      setFormData({
        type: 'money',
        amount: '',
        description: '',
        isAnonymous: false,
        metadata: {}
      })
      
      if (onSuccess) {
        onSuccess()
      }
    } catch (error) {
      setErrors({ general: 'Failed to submit donation. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  const renderTypeSpecificFields = () => {
    switch (formData.type) {
      case 'blood':
        return (
          <div>
            <label className="form-label">Blood Type</label>
            <select
              name="bloodType"
              value={formData.metadata.bloodType || ''}
              onChange={handleMetadataChange}
              className={`form-input ${errors.bloodType ? 'border-red-500' : ''}`}
            >
              <option value="">Select blood type</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
            {errors.bloodType && (
              <p className="text-red-500 text-sm mt-1">{errors.bloodType}</p>
            )}
          </div>
        )

      case 'clothes':
        return (
          <div>
            <label className="form-label">Clothing Category</label>
            <select
              name="clothingCategory"
              value={formData.metadata.clothingCategory || ''}
              onChange={handleMetadataChange}
              className={`form-input ${errors.clothingCategory ? 'border-red-500' : ''}`}
            >
              <option value="">Select category</option>
              <option value="winter">Winter Clothes</option>
              <option value="summer">Summer Clothes</option>
              <option value="children">Children's Clothes</option>
              <option value="formal">Formal Wear</option>
              <option value="casual">Casual Wear</option>
            </select>
            {errors.clothingCategory && (
              <p className="text-red-500 text-sm mt-1">{errors.clothingCategory}</p>
            )}
          </div>
        )

      case 'medicines':
        return (
          <div className="space-y-4">
            <div>
              <label className="form-label">Medicine Type</label>
              <select
                name="medicineType"
                value={formData.metadata.medicineType || ''}
                onChange={handleMetadataChange}
                className={`form-input ${errors.medicineType ? 'border-red-500' : ''}`}
              >
                <option value="">Select medicine type</option>
                <option value="tablets">Tablets</option>
                <option value="capsules">Capsules</option>
                <option value="syrups">Syrups</option>
                <option value="injections">Injections</option>
                <option value="ointments">Ointments</option>
              </select>
              {errors.medicineType && (
                <p className="text-red-500 text-sm mt-1">{errors.medicineType}</p>
              )}
            </div>
            <div>
              <label className="form-label">Expiry Date</label>
              <input
                type="date"
                name="expiryDate"
                value={formData.metadata.expiryDate || ''}
                onChange={handleMetadataChange}
                min={new Date().toISOString().split('T')[0]}
                className={`form-input ${errors.expiryDate ? 'border-red-500' : ''}`}
              />
              {errors.expiryDate && (
                <p className="text-red-500 text-sm mt-1">{errors.expiryDate}</p>
              )}
            </div>
          </div>
        )

      case 'food':
        return (
          <div>
            <label className="form-label">Food Type</label>
            <select
              name="foodType"
              value={formData.metadata.foodType || ''}
              onChange={handleMetadataChange}
              className={`form-input ${errors.foodType ? 'border-red-500' : ''}`}
            >
              <option value="">Select food type</option>
              <option value="grains">Grains (Rice, Wheat)</option>
              <option value="pulses">Pulses & Lentils</option>
              <option value="vegetables">Vegetables</option>
              <option value="fruits">Fruits</option>
              <option value="packaged">Packaged Food</option>
            </select>
            {errors.foodType && (
              <p className="text-red-500 text-sm mt-1">{errors.foodType}</p>
            )}
          </div>
        )

      default:
        return null
    }
  }

  const selectedType = donationTypes.find(type => type.id === formData.type)

  return (
    <div className="card max-w-2xl mx-auto">
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Heart className="h-6 w-6 text-charity-500" />
          <h2 className="text-2xl font-bold text-gray-900">Make a Donation</h2>
        </div>

        {!isAuthenticated && (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded mb-6">
            Please login to make a donation
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {errors.general && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {errors.general}
            </div>
          )}

          {/* Donation Type Selection */}
          <div>
            <label className="form-label">Donation Type</label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {donationTypes.map((type) => {
                const Icon = type.icon
                return (
                  <label
                    key={type.id}
                    className={`cursor-pointer border-2 rounded-lg p-3 text-center transition-all ${
                      formData.type === type.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="type"
                      value={type.id}
                      checked={formData.type === type.id}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <Icon className="h-6 w-6 mx-auto mb-2 text-gray-600" />
                    <div className="text-sm font-medium">{type.name}</div>
                  </label>
                )
              })}
            </div>
          </div>

          {/* Amount */}
          <div>
            <label className="form-label">
              Amount ({selectedType?.unit})
            </label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              className={`form-input ${errors.amount ? 'border-red-500' : ''}`}
              placeholder={selectedType?.placeholder}
              min="1"
              step={formData.type === 'money' ? '1' : '1'}
            />
            {errors.amount && (
              <p className="text-red-500 text-sm mt-1">{errors.amount}</p>
            )}
          </div>

          {/* Type-specific fields */}
          {renderTypeSpecificFields()}

          {/* Description */}
          <div>
            <label className="form-label">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className={`form-input ${errors.description ? 'border-red-500' : ''}`}
              placeholder="Tell us about your donation and its purpose..."
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description}</p>
            )}
          </div>

          {/* Anonymous donation */}
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="isAnonymous"
              id="isAnonymous"
              checked={formData.isAnonymous}
              onChange={handleChange}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label htmlFor="isAnonymous" className="text-sm text-gray-700">
              Make this donation anonymous
            </label>
          </div>

          <button
            type="submit"
            disabled={loading || !isAuthenticated}
            className="w-full btn-charity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : `Donate ${getDonationTypeIcon(formData.type)}`}
          </button>
        </form>
      </div>
    </div>
  )
}

export default DonationForm
