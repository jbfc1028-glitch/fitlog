import { useState } from 'react'
import DailyWorkoutCard from '../components/DailyWorkoutCard'
import { groupWorkoutsByDate } from '../lib/workoutUtils'
import { bodyParts as workoutBodyParts } from '../lib/workoutTemplates'
import Button from '../components/Button'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import useWorkouts from '../hooks/useWorkouts'

const bodyParts = ['전체', ...workoutBodyParts]

function WorkoutList() {
  const [selectedPart, setSelectedPart] = useState('전체')

  const { workouts, loading, error, refetch } = useWorkouts()

  const filteredWorkouts =
    selectedPart === '전체'
      ? workouts
      : workouts.filter(
        (workout) => workout.bodyPart === selectedPart
      )

  const groupedWorkouts = groupWorkoutsByDate(filteredWorkouts)

  return (
    <div>
      <h1>운동 기록 목록</h1>
      <p>나의 운동 기록을 확인하세요.</p>

      <div className="filter-buttons">
        {bodyParts.map((part) => (
          <Button
            key={part}
            variant={
              selectedPart === part ? 'primary' : 'secondary'
            }
            onClick={() => setSelectedPart(part)}
          >
            {part}
          </Button>
        ))}
      </div>

      {loading ? (
        <Loading message="운동 기록을 불러오는 중입니다." />
      ) : error ? (
        <ErrorState
          message={error}
          onRetry={refetch}
        />
      ) : (
        <>
          <p>총 {filteredWorkouts.length}개의 운동 기록</p>

          {filteredWorkouts.length === 0 ? (
            <EmptyState
              message={
                selectedPart === '전체'
                  ? '아직 등록된 운동 기록이 없습니다.'
                  : '해당 부위의 운동 기록이 없습니다.'
              }
            />
          ) : (
            <div className="daily-workout-grid">
              {groupedWorkouts.map(group => (
                <DailyWorkoutCard
                  key={group.date}
                  date={group.date}
                  workouts={group.workouts}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default WorkoutList