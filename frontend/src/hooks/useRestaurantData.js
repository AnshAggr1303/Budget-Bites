import { useState, useEffect, useCallback } from 'react'

export function useRestaurantData() {
  const [stats, setStats] = useState(null)
  const [clusters, setClusters] = useState([])
  const [cuisines, setCuisines] = useState([])
  const [cities, setCities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchAll = useCallback(() => {
    setLoading(true)
    setError(null)

    Promise.all([
      fetch('/api/stats').then(r => r.json()),
      fetch('/api/clusters').then(r => r.json()),
      fetch('/api/cuisines').then(r => r.json()),
      fetch('/api/cities').then(r => r.json()),
    ])
      .then(([statsData, clustersData, cuisinesData, citiesData]) => {
        setStats(statsData)
        setClusters(clustersData)
        setCuisines(cuisinesData)
        setCities(citiesData)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  return { stats, clusters, cuisines, cities, loading, error, refetch: fetchAll }
}
