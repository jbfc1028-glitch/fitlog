import { NavLink, useNavigate } from 'react-router-dom'
import Button from './Button'

function Header({ title, user, onSignOut }) {
  const navigate = useNavigate()

  async function handleSignOut() {
    try {
      await onSignOut()
      navigate('/login')
    } catch (error) {
      alert(`로그아웃 실패: ${error.message}`)
    }
  }

  return (
    <header className="header">
      <NavLink to="/" className="logo">
        {title}
      </NavLink>

      <nav className="nav">
        <NavLink to="/" end>홈</NavLink>

        {user ? (
          <>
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