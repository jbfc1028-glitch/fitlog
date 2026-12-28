import { useParams, Link } from 'react-router-dom'
import { mockWorkouts } from '../lib/mockWorkouts'

function WorkoutDetail() {
  const { id } = useParams()

  const workout = mockWorkouts.find(
    (item) => String(item.id) === id
  )

  if (!workout) {
    return (
      <div>
        <h1>운동 기록을 찾을 수 없습니다.</h1>
        <Link to="/workouts">목록으로 돌아가기</Link>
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

        <div className="detail-actions">
          <Link className="btn btn-secondary" to="/workouts">
            목록으로
          </Link>

          <Link
            className="btn btn-primary"
            to={`/workouts/${workout.id}/edit`}
          >
            수정하기
          </Link>
        </div>
      </article>
    </div>
  )
}

export default WorkoutDetail