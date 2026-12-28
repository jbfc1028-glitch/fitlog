import { Link } from 'react-router-dom'

function WorkoutCard({ workout }) {
  const volume = workout.weight * workout.reps * workout.sets

  return (
    <article className="workout-card">
      <div className="workout-card-top">
        <span className="body-part">{workout.bodyPart}</span>
        <span className="workout-date">{workout.date}</span>
      </div>

      <h2>{workout.exercise}</h2>

      <p>
        {workout.weight}kg × {workout.reps}회 × {workout.sets}세트
      </p>

      <div className="workout-card-bottom">
        <strong>볼륨: {volume.toLocaleString()}kg</strong>

        <Link to={`/workouts/${workout.id}`}>
          상세 보기 →
        </Link>
      </div>
    </article>
  )
}

export default WorkoutCard