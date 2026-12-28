import { useParams, Link } from 'react-router-dom'
import WorkoutForm from '../components/WorkoutForm'
import { mockWorkouts } from '../lib/mockWorkouts'

function WorkoutEdit() {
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

  function handleEdit(form) {
    console.log(id, form)
    alert('수정 완료! 아직 데이터베이스 연결 전입니다.')
  }

  return (
    <div>
      <h1>운동 기록 수정</h1>

      <WorkoutForm
        key={workout.id}
        initialValues={workout}
        onSubmit={handleEdit}
        submitLabel="수정하기"
      />
    </div>
  )
}

export default WorkoutEdit