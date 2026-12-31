import { useState, useEffect, useCallback } from 'react'
import { getRoutines } from '../lib/routineApi'
import { getErrorMessage } from '../lib/errorUtils'

function useRoutines() {
  const [routines, setRoutines] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchRoutines = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const data = await getRoutines()
      setRoutines(data)
    } catch (error) {
      setError(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchRoutines()
  }, [fetchRoutines])

  return {
    routines,
    loading,
    error,
    refetch: fetchRoutines
  }
}

export default useRoutines