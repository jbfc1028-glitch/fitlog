import { Link } from 'react-router-dom'

function WorkoutCard({ workout }) {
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
    <article className="workout-card">
      <div className="workout-card-top">
        <span className="body-part">{workout.bodyPart}</span>
        <span className="workout-date">{workout.date}</span>
      </div>

      <h2>{workout.exercise}</h2>

      <div className="workout-set-list">
        {workout.setGroups.map((group) => (
          <p key={group.id}>
            {group.weight}kg × {group.reps}회 × {group.sets}세트
          </p>
        ))}
      </div>

      <p>총 {totalSets}세트</p>

      <div className="workout-card-bottom">
        <strong>
          볼륨: {totalVolume.toLocaleString()}kg
        </strong>

        <Link to={`/workouts/${workout.id}`}>
          상세 보기 →
        </Link>
      </div>
    </article>
  )
}

export default WorkoutCard