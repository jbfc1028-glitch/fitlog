import { useState, useEffect, useCallback, useRef } from 'react'
import { getRoutines } from '../lib/routineApi'
import { getErrorMessage } from '../lib/errorUtils'

function useRoutines() {
  const [routines, setRoutines] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const requestId = useRef(0)

  const fetchRoutines = useCallback(async () => {
    const currentRequest = ++requestId.current

    setLoading(true)
    setError('')

    try {
      const data = await getRoutines()

      if (currentRequest === requestId.current) {
        setRoutines(data)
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
        await fetchRoutines()
      }
    }

    initialize()

    return () => {
      cancelled = true
      requestId.current += 1
    }
  }, [fetchRoutines])

  return {
    routines,
    loading,
    error,
    refetch: fetchRoutines
  }
}

export default useRoutines