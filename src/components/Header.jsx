import { NavLink, useNavigate } from 'react-router-dom'
import Button from './Button'
import useAuth from '../hooks/useAuth'

function Header({ title }) {
  const navigate = useNavigate()
  const { user, signOut: onSignOut } = useAuth()

  async function handleSignOut() {
    try {
      await onSignOut()
      navigate('/login')
    } catch (error) {
      alert(error.message || '로그아웃에 실패했습니다.')
    }
  }

  return (
    <header className="header">
      <NavLink to="/" className="logo">
        {title}
      </NavLink>

      <nav className="nav">
        <NavLink to="/" end>
          홈
        </NavLink>

        {user ? (
          <>
            <NavLink to="/routine">
              루틴 운동
            </NavLink>

            <NavLink to="/workouts" end>
              운동 기록
            </NavLink>

            <NavLink to="/workouts/new">
              운동 추가
            </NavLink>

            <NavLink to="/stats">
              운동 통계
            </NavLink>

            <Button
              variant="secondary"
              onClick={handleSignOut}
            >
              로그아웃
            </Button>
          </>
        ) : (
          <NavLink to="/login">
            로그인
          </NavLink>
        )}
      </nav>
    </header>
  )
}

export default Header