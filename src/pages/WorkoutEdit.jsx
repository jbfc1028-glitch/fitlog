import { useParams } from 'react-router-dom'
import WorkoutForm from '../components/WorkoutForm'

function WorkoutEdit() {
  const { id } = useParams()

  const initialValues = {
    date: '2026-12-28',
    bodyPart: '가슴',
    exercise: '벤치프레스',
    weight: '80',
    reps: '3',
    sets: '3',
    memo: '오늘 운동 완료'
  }

  function handleEdit(form) {
    console.log(id, form)
    alert('수정 완료! 아직 데이터베이스 연결 전입니다.')
  }

  return (
    <div>
      <h1>운동 기록 수정</h1>

      <WorkoutForm
        initialValues={initialValues}
        onSubmit={handleEdit}
        submitLabel="수정하기"
      />
    </div>
  )
}

export default WorkoutEdit