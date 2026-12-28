import { useState } from 'react'
import WorkoutCard from '../components/WorkoutCard'
import Button from '../components/Button'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import { mockWorkouts } from '../lib/mockWorkouts'

const bodyParts = [
  '전체', '가슴', '등', '하체', '어깨', '팔', '복근', '기타'
]

function WorkoutList() {
  const [selectedPart, setSelectedPart] = useState('전체')
  const [status, setStatus] = useState('success')

  const filteredWorkouts =
    selectedPart === '전체'
      ? mockWorkouts
      : mockWorkouts.filter(
          (workout) => workout.bodyPart === selectedPart
        )

  return (
    <div>
      <h1>운동 기록 목록</h1>
      <p>나의 운동 기록을 확인하세요.</p>

      <div className="filter-buttons">
        <Button onClick={() => setStatus('loading')}>
          로딩 테스트
        </Button>

        <Button
          variant="danger"
          onClick={() => setStatus('error')}
        >
          오류 테스트
        </Button>

        <Button
          variant="secondary"
          onClick={() => setStatus('success')}
        >
          정상 화면
        </Button>
      </div>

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

      {status === 'loading' ? (
        <Loading message="운동 기록을 불러오는 중입니다." />
      ) : status === 'error' ? (
        <ErrorState
          message="운동 기록을 불러오지 못했습니다."
          onRetry={() => setStatus('success')}
        />
      ) : (
        <>
          <p>총 {filteredWorkouts.length}개의 운동 기록</p>

          {filteredWorkouts.length === 0 ? (
            <EmptyState
              message="해당 부위의 운동 기록이 없습니다."
            />
          ) : (
            <div className="workout-grid">
              {filteredWorkouts.map((workout) => (
                <WorkoutCard
                  key={workout.id}
                  workout={workout}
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