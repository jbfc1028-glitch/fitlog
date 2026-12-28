function Loading({ message = '데이터를 불러오는 중입니다.' }) {
  return (
    <div className="status-box">
      <div className="loading-spinner"></div>
      <p>{message}</p>
    </div>
  )
}

export default Loading