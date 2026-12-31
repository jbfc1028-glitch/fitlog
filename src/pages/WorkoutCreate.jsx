import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import WorkoutForm from '../components/WorkoutForm'
import { createWorkout } from '../lib/workoutApi'
import { getErrorMessage } from '../lib/errorUtils'

function WorkoutCreate() {
  const navigate = useNavigate()

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleCreate(form) {
    if (submitting) return

    setSubmitting(true)
    setError('')

    try {
      await createWorkout(form)

      navigate('/workouts')
    } catch (error) {
      setError(getErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h1>운동 기록 추가</h1>

      {error && (
        <div className="form-error-alert" role="alert">
          <strong>저장 실패</strong>
          <p>{error}</p>
        </div>
      )}

      <WorkoutForm
        onSubmit={handleCreate}
        submitLabel={submitting ? '저장 중...' : '저장하기'}
        isSubmitting={submitting}
      />
    </div>
  )
}

export default WorkoutCreate