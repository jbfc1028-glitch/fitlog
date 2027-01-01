import { useState, useEffect, useCallback, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { getWorkout, deleteWorkout } from '../lib/workoutApi'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import Button from '../components/Button'
import { getErrorMessage } from '../lib/errorUtils'

function WorkoutDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [workout, setWorkout] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')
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

  async function handleDelete() {
    if (deleting) return

    const confirmed = window.confirm(
      '정말 이 운동 기록을 삭제하시겠습니까?'
    )

    if (!confirmed) return

    setDeleting(true)
    setDeleteError('')

    try {
      await deleteWorkout(id)

      navigate('/workouts', { replace: true })
    } catch (error) {
      setDeleteError(getErrorMessage(error))
    } finally {
      setDeleting(false)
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

  const totalVolume = workout.setGroups.reduce(
    (total, group) =>
      total + group.weight * group.reps * group.sets,
    0
  )

  const totalSets = workout.setGroups.reduce(
    (total, group) => total + Number(group.sets),
    0
  )

  return (
    <div>
      <h1>운동 기록 상세</h1>

      <article className="workout-detail">
        <div className="workout-card-top">
          <span className="body-part">
            {workout.bodyPart}
          </span>

          <span className="workout-date">
            {workout.date}
          </span>
        </div>

        <h2>{workout.exercise}</h2>

        <h3>세트 구성</h3>

        <div className="detail-set-list">
          {workout.setGroups.map((group, index) => (
            <div className="detail-set-row" key={group.id}>
              <span>구성 {index + 1}</span>

              <strong>
                {group.weight}kg × {group.reps}회 × {group.sets}세트
              </strong>

              <span>
                {(group.weight * group.reps * group.sets).toLocaleString()}kg
              </span>
            </div>
          ))}
        </div>

        <div className="volume-preview">
          <h3>총 세트 수</h3>
          <strong>{totalSets}세트</strong>

          <h3>총 운동 볼륨</h3>
          <strong>{totalVolume.toLocaleString()} kg</strong>
        </div>

        <h3>운동 메모</h3>
        <p>{workout.memo || '작성된 메모가 없습니다.'}</p>

        {deleteError && (
          <div className="form-error-alert" role="alert">
            <strong>삭제 실패</strong>
            <p>{deleteError}</p>
          </div>
        )}

        <div className="detail-actions">
          {!deleting && (
            <>
              <Link
                className="btn btn-secondary"
                to="/workouts"
              >
                목록으로
              </Link>

              <Link
                className="btn btn-primary"
                to={`/workouts/${workout.id}/edit`}
              >
                수정하기
              </Link>
            </>
          )}

          <Button
            variant="danger"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? '삭제 중...' : '삭제하기'}
          </Button>
        </div>
      </article>
    </div>
  )
}

export default WorkoutDetail