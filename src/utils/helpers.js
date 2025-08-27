// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// Format date
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Format relative time
export const formatRelativeTime = (dateString) => {
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now - date)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`
  if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`
  return `${Math.ceil(diffDays / 365)} years ago`
}

// Validate email
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validate phone number (Indian format)
export const validatePhone = (phone) => {
  const phoneRegex = /^(\+91)?[6-9]\d{9}$/
  return phoneRegex.test(phone.replace(/[-\s]/g, ''))
}

// Generate unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// Capitalize first letter
export const capitalizeFirst = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

// Get donation type icon
export const getDonationTypeIcon = (type) => {
  const icons = {
    money: '💰',
    blood: '🩸',
    clothes: '👕',
    medicines: '💊',
    food: '🍽️'
  }
  return icons[type] || '❤️'
}

// Get donation type color
export const getDonationTypeColor = (type) => {
  const colors = {
    money: 'bg-green-100 text-green-800',
    blood: 'bg-red-100 text-red-800',
    clothes: 'bg-blue-100 text-blue-800',
    medicines: 'bg-purple-100 text-purple-800',
    food: 'bg-orange-100 text-orange-800'
  }
  return colors[type] || 'bg-gray-100 text-gray-800'
}

// Debounce function
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Format number with commas
export const formatNumber = (num) => {
  return new Intl.NumberFormat('en-IN').format(num)
}

// Calculate donation impact
export const calculateImpact = (donations) => {
  const impact = {
    totalAmount: 0,
    bloodUnits: 0,
    clothingItems: 0,
    medicinePackages: 0,
    foodPackages: 0
  }

  donations.forEach(donation => {
    switch (donation.type) {
      case 'money':
        impact.totalAmount += donation.amount
        break
      case 'blood':
        impact.bloodUnits += donation.amount
        break
      case 'clothes':
        impact.clothingItems += donation.amount
        break
      case 'medicines':
        impact.medicinePackages += donation.amount
        break
      case 'food':
        impact.foodPackages += donation.amount
        break
    }
  })

  return impact
}
