import { Link } from 'react-router-dom'
import { calculateDailySummary } from '../lib/workoutUtils'

function DailyWorkoutCard({ date, workouts }) {
    const {
        totalExercises,
        bodyParts,
        totalSets,
        totalVolume
    } = calculateDailySummary(workouts)

    const [year, month, day] = date.split('-')

    return (
        <article className="daily-workout-card">
            <div className="daily-workout-header">
                <h2>
                    {year}년 {Number(month)}월 {Number(day)}일
                </h2>

                <p>
                    {bodyParts.join(' + ')} · 운동 {totalExercises}종목
                </p>
            </div>

            <div className="daily-workout-summary">
                <div>
                    <span>총 세트</span>
                    <strong>{totalSets}세트</strong>
                </div>

                <div>
                    <span>총 볼륨</span>
                    <strong>
                        {totalVolume.toLocaleString()} kg
                    </strong>
                </div>
            </div>

            <div className="daily-workout-list">
                {workouts.map(workout => (
                    <Link
                        key={workout.id}
                        to={`/workouts/${workout.id}`}
                        className="daily-workout-item"
                    >
                        <div>
                            <span>{workout.bodyPart}</span>
                            <h3>{workout.exercise}</h3>

                            {workout.setGroups.map(group => (
                                <p key={group.id}>
                                    {group.weight}kg × {group.reps}회 × {group.sets}세트
                                </p>
                            ))}
                        </div>

                        <span className="daily-workout-arrow">
                            ›
                        </span>
                    </Link>
                ))}
            </div>
        </article>
    )
}

export default DailyWorkoutCard