import React from 'react'
import { formatDate, getDonationTypeIcon, getDonationTypeColor, capitalizeFirst, formatCurrency } from '../../utils/helpers'

const DonationCard = ({ donation, showDonor = true }) => {
  const getDisplayValue = () => {
    switch (donation.type) {
      case 'money':
        return formatCurrency(donation.amount)
      case 'blood':
        return `${donation.amount} unit${donation.amount > 1 ? 's' : ''}`
      case 'clothes':
        return `${donation.amount} item${donation.amount > 1 ? 's' : ''}`
      case 'medicines':
        return `${donation.amount} package${donation.amount > 1 ? 's' : ''}`
      case 'food':
        return `${donation.amount} package${donation.amount > 1 ? 's' : ''}`
      default:
        return donation.amount
    }
  }

  const getMetadataDisplay = () => {
    const metadata = donation.metadata || {}
    const displays = []

    if (metadata.bloodType) {
      displays.push(`Blood Type: ${metadata.bloodType}`)
    }
    if (metadata.clothingCategory) {
      displays.push(`Category: ${capitalizeFirst(metadata.clothingCategory)}`)
    }
    if (metadata.medicineType) {
      displays.push(`Type: ${capitalizeFirst(metadata.medicineType)}`)
    }
    if (metadata.expiryDate) {
      displays.push(`Expires: ${formatDate(metadata.expiryDate)}`)
    }
    if (metadata.foodType) {
      displays.push(`Type: ${capitalizeFirst(metadata.foodType)}`)
    }

    return displays
  }

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">
              {getDonationTypeIcon(donation.type)}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">
                {capitalizeFirst(donation.type)} Donation
              </h3>
              <div className="flex items-center space-x-2 mt-1">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDonationTypeColor(donation.type)}`}>
                  {capitalizeFirst(donation.type)}
                </span>
                {donation.isAnonymous && (
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
                    Anonymous
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-primary-600">
              {getDisplayValue()}
            </div>
            <div className="text-sm text-gray-500">
              {formatDate(donation.createdAt)}
            </div>
          </div>
        </div>

        <p className="text-gray-700 mb-4 line-clamp-3">
          {donation.description}
        </p>

        {/* Metadata */}
        {getMetadataDisplay().length > 0 && (
          <div className="mb-4">
            <div className="text-sm text-gray-600 space-y-1">
              {getMetadataDisplay().map((display, index) => (
                <div key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-gray-300 rounded-full mr-2"></span>
                  {display}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Donor info */}
        {showDonor && !donation.isAnonymous && donation.donor && (
          <div className="border-t pt-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-primary-600 font-medium text-sm">
                  {donation.donor.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">
                  {donation.donor.name}
                </div>
                <div className="text-xs text-gray-500">Donor</div>
              </div>
            </div>
          </div>
        )}

        {showDonor && donation.isAnonymous && (
          <div className="border-t pt-4">
            <div className="text-sm text-gray-500 italic">
              Donated anonymously
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DonationCard
