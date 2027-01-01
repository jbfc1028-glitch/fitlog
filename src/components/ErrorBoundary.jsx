import { Component } from 'react'
import Button from './Button'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)

    this.state = {
      hasError: false,
    }
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    }
  }

  componentDidCatch(error, errorInfo) {
    console.error('페이지 오류:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="status-box" role="alert">
          <h2>페이지를 불러오지 못했습니다.</h2>

          <p>
            인터넷 연결을 확인한 후 다시 시도해 주세요.
          </p>

          <Button
            onClick={() => window.location.reload()}
          >
            다시 시도
          </Button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary