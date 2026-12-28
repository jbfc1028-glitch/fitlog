import Button from '../components/Button'

function Home() {
  return (
    <div>
      <h1>FitLog</h1>
      <p>나만의 운동 기록 관리 서비스</p>

      <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
        <Button onClick={() => alert('추가 버튼 클릭!')}>
          운동 추가
        </Button>

        <Button variant="secondary">
          수정
        </Button>

        <Button variant="danger">
          삭제
        </Button>

        <Button disabled>
          비활성화
        </Button>
      </div>
    </div>
  )
}

export default Home