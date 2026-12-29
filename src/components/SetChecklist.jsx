function SetChecklist({
    exerciseId,
    group,
    completedSets,
    onToggle
}) {
    const setCount = Number(group.sets)

    const canComplete =
        String(group.weight).trim() !== '' &&
        Number.isFinite(Number(group.weight)) &&
        Number(group.weight) >= 0 &&
        Number.isInteger(Number(group.reps)) &&
        Number(group.reps) > 0

    if (
        !Number.isInteger(setCount) ||
        setCount < 1 ||
        setCount > 100
    ) {
        return null
    }

    const setList = Array.from(
        { length: setCount },
        (_, index) => index
    )

    const completedCount = setList.filter(index =>
        completedSets[`${exerciseId}-${group.id}-${index}`]
    ).length

    return (
        <div className="set-checklist">
            <div className="set-checklist-header">
                <h4>세트 완료 체크</h4>
                <span>
                    {completedCount}/{setCount}세트 완료
                </span>
            </div>

            <div className="set-progress-track">
                <div
                    className="set-progress-fill"
                    style={{
                        width: `${completedCount / setCount * 100}%`
                    }}
                />
            </div>

            {!canComplete && (
                <p className="set-input-notice">
                    무게와 반복 횟수를 먼저 입력해 주세요.
                </p>
            )}

            {setList.map(index => {
                const setKey = `${exerciseId}-${group.id}-${index}`
                const completed = !!completedSets[setKey]

                return (
                    <label
                        key={setKey}
                        className={`set-check-row ${completed ? 'completed' : ''}`}
                    >
                        <strong>SET {index + 1}</strong>

                        <span>
                            {group.weight || '0'}kg
                        </span>

                        <span>
                            {group.reps || '0'}회
                        </span>

                        <input
                            type="checkbox"
                            disabled={!canComplete}
                            checked={completed}
                            onChange={() =>
                                onToggle(
                                    exerciseId,
                                    group.id,
                                    index
                                )
                            }
                        />
                    </label>
                )
            })}

            {completedCount === setCount && (
                <p className="set-complete-message">
                    ✓ 모든 세트 완료!
                </p>
            )}
        </div>
    )
}

export default SetChecklist