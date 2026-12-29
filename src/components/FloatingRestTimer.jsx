function FloatingRestTimer({
    remaining,
    running,
    onStart,
    onPause,
    onReset,
    onAddTime
}) {
    const minutes = String(
        Math.floor(remaining / 60)
    ).padStart(2, '0')

    const seconds = String(
        remaining % 60
    ).padStart(2, '0')

    return (
        <div className="floating-rest-timer">
            <div className="floating-rest-info">
                <span>
                    {remaining === 0
                        ? '휴식 완료!'
                        : running
                            ? '휴식 중'
                            : '휴식 대기 중'}
                </span>

                <strong>
                    {minutes}:{seconds}
                </strong>
            </div>

            <div className="floating-rest-actions">
                <button
                    type="button"
                    onClick={running ? onPause : onStart}
                >
                    {running ? '일시정지' : '시작'}
                </button>

                <button
                    type="button"
                    onClick={onAddTime}
                >
                    +30초
                </button>

                <button
                    type="button"
                    onClick={onReset}
                >
                    초기화
                </button>
            </div>
        </div>
    )
}

export default FloatingRestTimer