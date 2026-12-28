import { useState, useEffect, useCallback } from 'react'
import { getWorkouts } from '../lib/workoutApi'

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
      setError(error.message || '운동 기록을 불러오지 못했습니다.')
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