import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import WorkoutList from './pages/WorkoutList'
import './App.css'

function App() {
  return (
    <div>
      <nav>
        <Link to="/">홈</Link>
        {' | '}
        <Link to="/workouts">운동 기록</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/workouts" element={<WorkoutList />} />
      </Routes>
    </div>
  )
}

export default App