import { useState, useEffect, useCallback } from 'react'
import { getRoutines } from '../lib/routineApi'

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
      setError(
        error.message || '루틴을 불러오지 못했습니다.'
      )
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