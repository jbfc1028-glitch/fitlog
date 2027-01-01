import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import ProtectedRoute from './components/ProtectedRoute'
import Loading from './components/Loading'
import ErrorBoundary from './components/ErrorBoundary'
import useAuth from './hooks/useAuth'
import Home from './pages/Home'

import './App.css'

const WorkoutList = lazy(() => import('./pages/WorkoutList'))
const WorkoutDetail = lazy(() => import('./pages/WorkoutDetail'))
const WorkoutCreate = lazy(() => import('./pages/WorkoutCreate'))
const WorkoutEdit = lazy(() => import('./pages/WorkoutEdit'))
const WorkoutRoutine = lazy(() => import('./pages/WorkoutRoutine'))
const Stats = lazy(() => import('./pages/Stats'))
const Login = lazy(() => import('./pages/Login'))
const NotFound = lazy(() => import('./pages/NotFound'))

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
        <ErrorBoundary>
          <Suspense
            fallback={
              <Loading message="페이지를 불러오는 중입니다." />
            }
          >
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
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  )
}

export default App