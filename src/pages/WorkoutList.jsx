import WorkoutCard from '../components/WorkoutCard'

function WorkoutList() {
  const workouts = [
    {
      id: 1,
      date: '2026-12-28',
      bodyPart: '가슴',
      exercise: '벤치프레스',
      weight: 80,
      reps: 3,
      sets: 3
    },
    {
      id: 2,
      date: '2026-12-27',
      bodyPart: '등',
      exercise: '데드리프트',
      weight: 100,
      reps: 5,
      sets: 3
    },
    {
      id: 3,
      date: '2026-12-26',
      bodyPart: '하체',
      exercise: '스쿼트',
      weight: 90,
      reps: 8,
      sets: 4
    }
  ]

  return (
    <div>
      <h1>운동 기록 목록</h1>
      <p>나의 운동 기록을 확인하세요.</p>

      <div className="workout-grid">
        {workouts.map((workout) => (
          <WorkoutCard
            key={workout.id}
            workout={workout}
          />
        ))}
      </div>
    </div>
  )
}

export default WorkoutList