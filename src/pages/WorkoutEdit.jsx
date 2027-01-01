import { useState, useEffect, useCallback, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import WorkoutForm from '../components/WorkoutForm'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import { getWorkout, updateWorkout } from '../lib/workoutApi'
import { getErrorMessage } from '../lib/errorUtils'

function WorkoutEdit() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [workout, setWorkout] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const requestId = useRef(0)

  const fetchWorkout = useCallback(async () => {
    const currentRequest = ++requestId.current

    setLoading(true)
    setError('')

    try {
      const data = await getWorkout(id)

      if (currentRequest === requestId.current) {
        setWorkout(data)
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
  }, [id])

  useEffect(() => {
    let cancelled = false

    async function initialize() {
      await Promise.resolve()

      if (!cancelled) {
        await fetchWorkout()
      }
    }

    initialize()

    return () => {
      cancelled = true
      requestId.current += 1
    }
  }, [fetchWorkout])

  async function handleEdit(form) {
    if (submitting) return

    setSubmitting(true)
    setSubmitError('')

    try {
      await updateWorkout(id, form)

      navigate(`/workouts/${id}`)
    } catch (error) {
      setSubmitError(getErrorMessage(error))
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
        <div className="form-error-alert" role="alert">
          <strong>수정 실패</strong>
          <p>{submitError}</p>
        </div>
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