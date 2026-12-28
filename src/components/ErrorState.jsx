import Button from './Button'

function ErrorState({
  message = '오류가 발생했습니다.',
  onRetry
}) {
  return (
    <div className="status-box">
      <h3 className="status-error">오류 발생</h3>
      <p>{message}</p>

      {onRetry && (
        <Button onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </div>
  )
}

export default ErrorState