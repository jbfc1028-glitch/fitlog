import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import WorkoutForm from '../components/WorkoutForm'
import { createWorkout } from '../lib/workoutApi'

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
      setError(
        error.message || '운동 기록 저장에 실패했습니다.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h1>운동 기록 추가</h1>

      {error && (
        <p className="error-message">{error}</p>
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