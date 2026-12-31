import useWorkouts from '../hooks/useWorkouts'
import WorkoutProgress from '../components/WorkoutProgress'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'

function Stats() {
  const { workouts, loading, error, refetch } = useWorkouts()

  if (loading) {
    return <Loading message="운동 통계를 계산하는 중입니다." />
  }

  if (error) {
    return <ErrorState message={error} onRetry={refetch} />
  }

  if (workouts.length === 0) {
    return (
      <div>
        <h1>운동 통계</h1>
        <EmptyState message="운동 기록을 추가하면 통계를 확인할 수 있습니다." />
      </div>
    )
  }

  const totalWorkouts = workouts.length

  const totalSets = workouts.reduce(
    (total, workout) =>
      total + workout.setGroups.reduce(
        (sum, group) => sum + Number(group.sets),
        0
      ),
    0
  )

  const totalVolume = workouts.reduce(
    (total, workout) =>
      total + workout.setGroups.reduce(
        (sum, group) =>
          sum + group.weight * group.reps * group.sets,
        0
      ),
    0
  )

  const totalDays = new Set(
    workouts.map((workout) => workout.date)
  ).size

  const bodyPartCounts = {}

  workouts.forEach((workout) => {
    const part = workout.bodyPart

    bodyPartCounts[part] =
      (bodyPartCounts[part] || 0) + 1
  })

  const bestWeights = new Map()

  workouts.forEach((workout) => {
    const maxWeight = Math.max(
      ...workout.setGroups.map(
        (group) => Number(group.weight)
      )
    )

    const previousBest =
      bestWeights.get(workout.exercise) || 0

    bestWeights.set(
      workout.exercise,
      Math.max(previousBest, maxWeight)
    )
  })

  return (
    <div className="stats-page">
      <h1>운동 통계</h1>
      <p>나의 운동 성과를 한눈에 확인하세요.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>총 운동 기록</h3>
          <strong>{totalWorkouts}개</strong>
        </div>

        <div className="stat-card">
          <h3>총 세트 수</h3>
          <strong>{totalSets.toLocaleString()}세트</strong>
        </div>

        <div className="stat-card">
          <h3>누적 운동 볼륨</h3>
          <strong>{totalVolume.toLocaleString()}kg</strong>
        </div>

        <div className="stat-card">
          <h3>운동한 날짜</h3>
          <strong>{totalDays}일</strong>
        </div>
      </div>

      <section className="stats-section">
        <h2>부위별 운동 비율</h2>
        <p>운동 기록 개수를 기준으로 계산합니다.</p>

        {Object.entries(bodyPartCounts)
          .sort((a, b) => b[1] - a[1])
          .map(([part, count]) => {
            const percentage =
              (count / totalWorkouts) * 100

            return (
              <div className="stat-bar-item" key={part}>
                <div className="stat-bar-label">
                  <span>{part} ({count}개)</span>
                  <strong>{percentage.toFixed(1)}%</strong>
                </div>

                <div className="stat-bar-track">
                  <div
                    className="stat-bar-fill"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            )
          })}
      </section>

            <section className="stats-section">
        <h2>운동별 최고 중량</h2>

        {[...bestWeights.entries()]
          .sort((a, b) => b[1] - a[1])
          .map(([exercise, weight]) => (
            <div className="record-row" key={exercise}>
              <span>{exercise}</span>
              <strong>{weight.toLocaleString()}kg</strong>
            </div>
          ))}
      </section>

      <WorkoutProgress workouts={workouts} />
    </div>
  )
}

export default Stats