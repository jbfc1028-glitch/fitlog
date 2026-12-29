import Button from './Button'

const restOptions = [
    { label: '1분', seconds: 60 },
    { label: '1분 30초', seconds: 90 },
    { label: '2분', seconds: 120 },
    { label: '3분', seconds: 180 },
    { label: '5분', seconds: 300 }
]

function RestTimer({
    duration,
    remaining,
    running,
    onChangeDuration,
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

    const progress = Math.min(
        100,
        remaining / duration * 100
    )

    return (
        <section className="rest-timer">
            <h2>휴식 타이머</h2>

            <div className="rest-timer-display">
                <strong>
                    {minutes}:{seconds}
                </strong>

                <p role="status">
                    {remaining === 0
                        ? '휴식 완료! 다음 세트 준비'
                        : running
                            ? '휴식 중...'
                            : '휴식 대기 중'}
                </p>
            </div>

            <div className="rest-progress-track">
                <div
                    className="rest-progress-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="rest-duration-buttons">
                {restOptions.map(option => (
                    <Button
                        key={option.seconds}
                        variant={
                            duration === option.seconds
                                ? 'primary'
                                : 'secondary'
                        }
                        onClick={() =>
                            onChangeDuration(option.seconds)
                        }
                    >
                        {option.label}
                    </Button>
                ))}
            </div>

            <div className="rest-timer-actions">
                <Button
                    onClick={running ? onPause : onStart}
                >
                    {running
                        ? '일시정지'
                        : remaining > 0 && remaining !== duration
                            ? '재개'
                            : '휴식 시작'}
                </Button>

                <Button
                    variant="secondary"
                    onClick={onReset}
                >
                    초기화
                </Button>

                <Button
                    variant="secondary"
                    onClick={onAddTime}
                >
                    + 30초
                </Button>
            </div>
        </section>
    )
}

export default RestTimer