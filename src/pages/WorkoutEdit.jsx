import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import WorkoutForm from '../components/WorkoutForm'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import { getWorkout, updateWorkout } from '../lib/workoutApi'

function WorkoutEdit() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [workout, setWorkout] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fetchWorkout = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const data = await getWorkout(id)
      setWorkout(data)
    } catch (error) {
      setError(
        error.message || '운동 기록을 불러오지 못했습니다.'
      )
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchWorkout()
  }, [fetchWorkout])

  async function handleEdit(form) {
    if (submitting) return

    setSubmitting(true)
    setSubmitError('')

    try {
      await updateWorkout(id, form)

      navigate(`/workouts/${id}`)
    } catch (error) {
      setSubmitError(
        error.message || '운동 기록 수정에 실패했습니다.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <Loading message="운동 기록을 불러오는 중입니다." />
  }

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={fetchWorkout}
      />
    )
  }

  if (!workout) {
    return (
      <div>
        <EmptyState message="운동 기록을 찾을 수 없습니다." />

        <div className="detail-actions">
          <Link className="btn btn-secondary" to="/workouts">
            목록으로 돌아가기
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h1>운동 기록 수정</h1>

      {submitError && (
        <p className="error-message">{submitError}</p>
      )}

      <WorkoutForm
        key={workout.id}
        initialValues={workout}
        onSubmit={handleEdit}
        submitLabel={submitting ? '수정 중...' : '수정하기'}
        isSubmitting={submitting}
      />

      <div className="detail-actions">
        <Link
          className="btn btn-secondary"
          to={`/workouts/${id}`}
        >
          수정 취소
        </Link>
      </div>
    </div>
  )
}

export default WorkoutEdit