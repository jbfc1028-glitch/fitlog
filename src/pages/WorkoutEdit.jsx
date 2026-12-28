import { useParams } from 'react-router-dom'

function WorkoutEdit() {
  const { id } = useParams()

  return (
    <div>
      <h1>운동 기록 수정</h1>
      <p>수정할 운동 기록 ID: {id}</p>
    </div>
  )
}

export default WorkoutEdit