import React, { useState, useEffect } from 'react'
import { Search, Filter, SortAsc, SortDesc } from 'lucide-react'
import DonationCard from './DonationCard'
import { donationService, userService } from '../../services/api'
import { capitalizeFirst } from '../../utils/helpers'

const DonationList = ({ userId = null, showDonor = true }) => {
  const [donations, setDonations] = useState([])
  const [filteredDonations, setFilteredDonations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const [sortOrder, setSortOrder] = useState('desc')

  const donationTypes = ['all', 'money', 'blood', 'clothes', 'medicines', 'food']

  useEffect(() => {
    fetchDonations()
  }, [userId])

  useEffect(() => {
    filterAndSortDonations()
  }, [donations, searchTerm, filterType, sortBy, sortOrder])

  const fetchDonations = async () => {
    try {
      setLoading(true)
      const filters = {
        _sort: 'createdAt',
        _order: 'desc'
      }
      
      if (userId) {
        filters.userId = userId
      }

      const donationsData = await donationService.getDonations(filters)
      
      // Fetch donor information for each donation
      const donationsWithDonors = await Promise.all(
        donationsData.map(async (donation) => {
          if (!donation.isAnonymous && donation.userId) {
            try {
              const donor = await userService.getUserById(donation.userId)
              return { ...donation, donor }
            } catch (error) {
              return donation
            }
          }
          return donation
        })
      )

      setDonations(donationsWithDonors)
    } catch (error) {
      setError('Failed to fetch donations')
    } finally {
      setLoading(false)
    }
  }

  const filterAndSortDonations = () => {
    let filtered = [...donations]

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(donation =>
        donation.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        donation.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (!donation.isAnonymous && donation.donor?.name.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Apply type filter
    if (filterType !== 'all') {
      filtered = filtered.filter(donation => donation.type === filterType)
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue, bValue

      switch (sortBy) {
        case 'amount':
          aValue = a.amount
          bValue = b.amount
          break
        case 'type':
          aValue = a.type
          bValue = b.type
          break
        case 'date':
        default:
          aValue = new Date(a.createdAt)
          bValue = new Date(b.createdAt)
          break
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    setFilteredDonations(filtered)
  }

  const toggleSortOrder = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, index) => (
          <div key={index} className="card animate-pulse">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-300 rounded"></div>
                  <div>
                    <div className="w-32 h-4 bg-gray-300 rounded mb-2"></div>
                    <div className="w-20 h-3 bg-gray-300 rounded"></div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="w-20 h-6 bg-gray-300 rounded mb-2"></div>
                  <div className="w-16 h-3 bg-gray-300 rounded"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="w-full h-4 bg-gray-300 rounded"></div>
                <div className="w-3/4 h-4 bg-gray-300 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 mb-4">{error}</div>
        <button
          onClick={fetchDonations}
          className="btn-primary"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="card">
        <div className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search donations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-input pl-10"
                />
              </div>
            </div>

            {/* Type Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="form-input min-w-32"
              >
                {donationTypes.map(type => (
                  <option key={type} value={type}>
                    {capitalizeFirst(type)}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="flex items-center space-x-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="form-input min-w-32"
              >
                <option value="date">Date</option>
                <option value="amount">Amount</option>
                <option value="type">Type</option>
              </select>
              <button
                onClick={toggleSortOrder}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                {sortOrder === 'asc' ? (
                  <SortAsc className="h-4 w-4" />
                ) : (
                  <SortDesc className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {filteredDonations.length} of {donations.length} donations
      </div>

      {/* Donations List */}
      {filteredDonations.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-gray-500 mb-4">
            {donations.length === 0 ? 'No donations found' : 'No donations match your search criteria'}
          </div>
          {searchTerm || filterType !== 'all' ? (
            <button
              onClick={() => {
                setSearchTerm('')
                setFilterType('all')
              }}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          ) : null}
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredDonations.map((donation) => (
            <DonationCard
              key={donation.id}
              donation={donation}
              showDonor={showDonor}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default DonationList
