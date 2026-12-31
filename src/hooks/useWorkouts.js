import { useState, useEffect, useCallback } from 'react'
import { getWorkouts } from '../lib/workoutApi'
import { getErrorMessage } from '../lib/errorUtils'

function useWorkouts() {
  const [workouts, setWorkouts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchWorkouts = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const data = await getWorkouts()
      setWorkouts(data)
    } catch (error) {
      setError(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchWorkouts()
  }, [fetchWorkouts])

  return {
    workouts,
    loading,
    error,
    refetch: fetchWorkouts
  }
}

export default useWorkouts