import { useState, useEffect } from 'react'
import { getPreviousWorkouts } from '../lib/workoutApi'
import { getErrorMessage } from '../lib/errorUtils'

function usePreviousWorkouts(date) {
    const [result, setResult] = useState({
        date: null,
        workouts: [],
        error: ''
    })

    useEffect(() => {
        if (!date) return

        let cancelled = false

        async function fetchPreviousWorkouts() {
            try {
                const data = await getPreviousWorkouts(date)

                if (!cancelled) {
                    setResult({
                        date,
                        workouts: data,
                        error: ''
                    })
                }
            } catch (error) {
                if (!cancelled) {
                    setResult({
                        date,
                        workouts: [],
                        error: getErrorMessage(error)
                    })
                }
            }
        }

        fetchPreviousWorkouts()

        return () => {
            cancelled = true
        }
    }, [date])

    const loading = Boolean(date) && result.date !== date

    function findPreviousWorkout(bodyPart, exercise) {
        if (!date || loading || result.error) return null

        return result.workouts.find(
            item =>
                item.bodyPart === bodyPart &&
                item.exercise.trim().toLowerCase() ===
                exercise.trim().toLowerCase()
        ) || null
    }

    return {
        loading,
        error: loading || !date ? '' : result.error,
        findPreviousWorkout
    }
}

export default usePreviousWorkouts