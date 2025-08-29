import React, { useState, useEffect } from 'react'
import { Heart, Users, Target, Award, TrendingUp, DollarSign, Droplets, Shirt, Pill, UtensilsCrossed } from 'lucide-react'
import { statsService } from '../../services/api'
import { formatCurrency, formatNumber } from '../../utils/helpers'

const ImpactStats = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const statsData = await statsService.getStats()
      setStats(statsData)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[...Array(8)].map((_, index) => (
          <div key={index} className="card animate-pulse">
            <div className="p-6 text-center">
              <div className="w-12 h-12 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <div className="w-16 h-8 bg-gray-300 rounded mx-auto mb-2"></div>
              <div className="w-20 h-4 bg-gray-300 rounded mx-auto"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-500">Failed to load impact statistics</div>
      </div>
    )
  }

  const statItems = [
    {
      icon: DollarSign,
      value: formatCurrency(stats.totalDonations),
      label: 'Total Donations',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: Users,
      value: formatNumber(stats.donorsCount),
      label: 'Generous Donors',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: Heart,
      value: formatNumber(stats.beneficiariesHelped),
      label: 'Lives Impacted',
      color: 'text-charity-600',
      bgColor: 'bg-charity-100'
    },
    {
      icon: Target,
      value: formatNumber(stats.projectsCompleted),
      label: 'Projects Completed',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      icon: Droplets,
      value: formatNumber(stats.bloodUnitsCollected),
      label: 'Blood Units Collected',
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      icon: Pill,
      value: formatNumber(stats.medicinesDistributed),
      label: 'Medicine Packages',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100'
    },
    {
      icon: Shirt,
      value: formatNumber(stats.clothingItemsDistributed),
      label: 'Clothing Items',
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-100'
    },
    {
      icon: UtensilsCrossed,
      value: formatNumber(stats.foodPackagesDistributed),
      label: 'Food Packages',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ]

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Impact</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Together, we're making a real difference in rural communities. 
          Here's what we've achieved with your generous support.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {statItems.map((item, index) => {
          const Icon = item.icon
          return (
            <div key={index} className="card hover:shadow-lg transition-shadow duration-200">
              <div className="p-6 text-center">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${item.bgColor} mb-4`}>
                  <Icon className={`h-6 w-6 ${item.color}`} />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {item.value}
                </div>
                <div className="text-sm text-gray-600">
                  {item.label}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Achievement Highlights */}
      <div className="card">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Award className="h-6 w-6 text-yellow-500" />
            <h3 className="text-xl font-semibold text-gray-900">Recent Achievements</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="font-semibold text-green-900">25% Growth</div>
              <div className="text-sm text-green-700">In monthly donations</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="font-semibold text-blue-900">500+ New Donors</div>
              <div className="text-sm text-blue-700">Joined this month</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="font-semibold text-purple-900">3 New Projects</div>
              <div className="text-sm text-purple-700">Launched successfully</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  
      )
    }

export default ImpactStats
