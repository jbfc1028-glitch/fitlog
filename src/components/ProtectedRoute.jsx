import { Navigate } from 'react-router-dom'
import Loading from './Loading'

function ProtectedRoute({ user, loading, children }) {
  if (loading) {
    return <Loading message="로그인 상태를 확인하는 중입니다." />
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute