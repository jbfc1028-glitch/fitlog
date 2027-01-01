import { useState, useEffect, useCallback, useRef } from 'react'
import { getWorkouts } from '../lib/workoutApi'
import { getErrorMessage } from '../lib/errorUtils'

function useWorkouts() {
  const [workouts, setWorkouts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const requestId = useRef(0)

  const fetchWorkouts = useCallback(async () => {
    const currentRequest = ++requestId.current

    setLoading(true)
    setError('')

    try {
      const data = await getWorkouts()

      if (currentRequest === requestId.current) {
        setWorkouts(data)
      }
    } catch (error) {
      if (currentRequest === requestId.current) {
        setError(getErrorMessage(error))
      }
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    async function initialize() {
      await Promise.resolve()

      if (!cancelled) {
        await fetchWorkouts()
      }
    }

    initialize()

    return () => {
      cancelled = true
      requestId.current += 1
    }
  }, [fetchWorkouts])

  return {
    workouts,
    loading,
    error,
    refetch: fetchWorkouts
  }
}

export default useWorkouts