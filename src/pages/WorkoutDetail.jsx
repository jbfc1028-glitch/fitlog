import { useParams } from 'react-router-dom'

function WorkoutDetail() {
  const { id } = useParams()

  return (
    <div>
      <h1>운동 기록 상세</h1>
      <p>운동 기록 ID: {id}</p>
    </div>
  )
}

export default WorkoutDetail