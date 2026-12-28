import { NavLink } from 'react-router-dom'

function Header({ title }) {
  return (
    <header className="header">
      <NavLink to="/" className="logo">{title}</NavLink>

      <nav className="nav">
        <NavLink to="/" end>홈</NavLink>
        <NavLink to="/workouts" end>운동 기록</NavLink>
        <NavLink to="/workouts/new">운동 추가</NavLink>
        <NavLink to="/stats">운동 통계</NavLink>
      </nav>
    </header>
  )
}

export default Header