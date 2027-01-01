import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { getErrorMessage } from '../lib/errorUtils'
import Input from '../components/Input'
import Button from '../components/Button'

function Login() {
  const navigate = useNavigate()

  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()

    setError('')
    setMessage('')

    if (!email.trim() || !password) {
      setError('이메일과 비밀번호를 입력해 주세요.')
      return
    }

    if (password.length < 8) {
      setError('비밀번호는 8자 이상이어야 합니다.')
      return
    }

    setLoading(true)

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: window.location.origin
          }
        })

        if (error) throw error

        setMessage('회원가입 요청 완료! 이메일 인증을 진행해 주세요.')
        setPassword('')
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        })

        if (error) throw error

        navigate('/')
      }
    } catch (error) {
      setError(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  function toggleMode() {
    setIsSignUp((prev) => !prev)
    setError('')
    setMessage('')
    setPassword('')
  }

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>{isSignUp ? '회원가입' : '로그인'}</h1>

        <p>FitLog에서 나만의 운동 기록을 관리하세요.</p>

        <Input
          label="이메일"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="이메일을 입력하세요"
          required
        />

        <Input
          label="비밀번호"
          name="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="비밀번호 8자 이상"
          required
        />

        {error && (
          <div className="form-error-alert" role="alert">
            <strong>{isSignUp ? '회원가입 오류' : '로그인 오류'}</strong>
            <p>{error}</p>
          </div>
        )}

        {message && (
          <p className="success-message">{message}</p>
        )}
        <Button type="submit" disabled={loading}>
          {loading
            ? '처리 중...'
            : isSignUp
              ? '회원가입'
              : '로그인'}
        </Button>

        <Button
          variant="secondary"
          onClick={toggleMode}
          disabled={loading}
        >
          {isSignUp
            ? '이미 계정이 있으신가요? 로그인'
            : '계정이 없으신가요? 회원가입'}
        </Button>
      </form>
    </div>
  )
}

export default Login