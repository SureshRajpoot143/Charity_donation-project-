import axios from 'axios'

const API_BASE_URL = 'http://localhost:3001'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
})

// Users API
export const userService = {
  async getUsers() {
    const response = await api.get('/users')
    return response.data
  },

  async createUser(userData) {
    const response = await api.post('/users', userData)
    return response.data
  },

  async getUserById(id) {
    const response = await api.get(`/users/${id}`)
    return response.data
  },

  async getUserByEmail(email) {
    const response = await api.get(`/users?email=${email}`)
    return response.data[0]
  }
}

// Donations API
export const donationService = {
  async getDonations(filters = {}) {
    let url = '/donations'
    const params = new URLSearchParams()
    
    if (filters.userId) params.append('userId', filters.userId)
    if (filters.type) params.append('type', filters.type)
    if (filters._sort) params.append('_sort', filters._sort)
    if (filters._order) params.append('_order', filters._order)
    
    if (params.toString()) {
      url += `?${params.toString()}`
    }
    
    const response = await api.get(url)
    return response.data
  },

  async createDonation(donationData) {
    const response = await api.post('/donations', {
      ...donationData,
      createdAt: new Date().toISOString()
    })
    return response.data
  },

  async getDonationById(id) {
    const response = await api.get(`/donations/${id}`)
    return response.data
  }
}

// Stories API
export const storyService = {
  async getStories() {
    const response = await api.get('/stories')
    return response.data
  },

  async createStory(storyData) {
    const response = await api.post('/stories', storyData)
    return response.data
  }
}

// Stats API
export const statsService = {
  async getStats() {
    const response = await api.get('/stats')
    return response.data
  },

  async updateStats(statsData) {
    const response = await api.put('/stats', statsData)
    return response.data
  }
}

export default api
