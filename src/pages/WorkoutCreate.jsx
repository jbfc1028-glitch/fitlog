import WorkoutForm from '../components/WorkoutForm'

function WorkoutCreate() {
  function handleCreate(form) {
    console.log(form)
    alert('입력 완료! 아직 데이터베이스 연결 전입니다.')
  }

  return (
    <div>
      <h1>운동 기록 추가</h1>
      <WorkoutForm onSubmit={handleCreate} />
    </div>
  )
}

export default WorkoutCreate