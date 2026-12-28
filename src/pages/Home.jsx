import { useState } from 'react'
import Button from '../components/Button'
import { supabase } from '../lib/supabase'

function Home() {
  const [message, setMessage] = useState('')

  async function testConnection() {
    setMessage('연결 확인 중...')

    try {
      const { error } = await supabase.auth.getUser()

      if (error && error.name !== 'AuthSessionMissingError') {
        throw error
      }

      const { error: dbError } = await supabase
        .from('workouts')
        .select('id')
        .limit(1)

      if (dbError && dbError.code !== '42501') {
        throw dbError
      }

      setMessage('Supabase 응답 확인 완료!')
    } catch (error) {
      setMessage(`연결 실패: ${error.message}`)
    }
  }

  return (
    <div>
      <h1>FitLog</h1>
      <p>나만의 운동 기록 관리 서비스</p>

      <div style={{ marginTop: '24px' }}>
        <Button onClick={testConnection}>
          Supabase 연결 테스트
        </Button>
      </div>

      <p style={{ marginTop: '16px' }}>{message}</p>
    </div>
  )
}

export default Home