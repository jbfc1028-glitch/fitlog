function EmptyState({
  message = '등록된 데이터가 없습니다.'
}) {
  return (
    <div className="status-box">
      <h3>기록이 없습니다.</h3>
      <p>{message}</p>
    </div>
  )
}

export default EmptyState