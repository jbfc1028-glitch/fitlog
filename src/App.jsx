import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import WorkoutList from './pages/WorkoutList'
import WorkoutDetail from './pages/WorkoutDetail'
import WorkoutCreate from './pages/WorkoutCreate'
import WorkoutEdit from './pages/WorkoutEdit'
import Stats from './pages/Stats'
import NotFound from './pages/NotFound'
import './App.css'

function App() {
  return (
    <div>
      <Header title="FitLog" />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/workouts" element={<WorkoutList />} />
          <Route path="/workouts/new" element={<WorkoutCreate />} />
          <Route path="/workouts/:id" element={<WorkoutDetail />} />
          <Route path="/workouts/:id/edit" element={<WorkoutEdit />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App