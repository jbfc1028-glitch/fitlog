import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import ProtectedRoute from './components/ProtectedRoute'
import Loading from './components/Loading'
import useAuth from './hooks/useAuth'

import Home from './pages/Home'
import WorkoutList from './pages/WorkoutList'
import WorkoutDetail from './pages/WorkoutDetail'
import WorkoutCreate from './pages/WorkoutCreate'
import WorkoutEdit from './pages/WorkoutEdit'
import WorkoutRoutine from './pages/WorkoutRoutine'
import Stats from './pages/Stats'
import Login from './pages/Login'
import NotFound from './pages/NotFound'

import './App.css'

function App() {
  const { user, loading, signOut } = useAuth()

  if (loading) {
    return (
      <Loading message="로그인 상태를 확인하는 중입니다." />
    )
  }

  return (
    <div>
      <Header
        title="FitLog"
        user={user}
        onSignOut={signOut}
      />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home user={user} />} />

          <Route
            path="/login"
            element={
              user
                ? <Navigate to="/" replace />
                : <Login />
            }
          />

          <Route
            path="/workouts"
            element={
              <ProtectedRoute user={user} loading={loading}>
                <WorkoutList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/workouts/new"
            element={
              <ProtectedRoute user={user} loading={loading}>
                <WorkoutCreate />
              </ProtectedRoute>
            }
          />

          <Route
            path="/workouts/:id"
            element={
              <ProtectedRoute user={user} loading={loading}>
                <WorkoutDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/workouts/:id/edit"
            element={
              <ProtectedRoute user={user} loading={loading}>
                <WorkoutEdit />
              </ProtectedRoute>
            }
          />

          <Route
            path="/routine"
            element={
              <ProtectedRoute user={user} loading={loading}>
                <WorkoutRoutine />
              </ProtectedRoute>
            }
          />

          <Route
            path="/stats"
            element={
              <ProtectedRoute user={user} loading={loading}>
                <Stats />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App