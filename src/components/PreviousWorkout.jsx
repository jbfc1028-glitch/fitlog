import Button from './Button'

function PreviousWorkout({ workout, onApply, disabled }) {
    if (!workout) return null

    const totalSets = workout.setGroups.reduce(
        (total, group) => total + Number(group.sets),
        0
    )

    const totalVolume = workout.setGroups.reduce(
        (total, group) =>
            total + group.weight * group.reps * group.sets,
        0
    )

    return (
        <div className="previous-workout">
            <h3>지난 운동 기록</h3>

            <p>운동 날짜: {workout.date}</p>

            {workout.setGroups.map((group, index) => (
                <p key={index}>
                    {group.weight}kg × {group.reps}회 × {group.sets}세트
                </p>
            ))}

            <p>
                총 {totalSets}세트 · 볼륨 {totalVolume.toLocaleString()}kg
            </p>

            <Button
                variant="secondary"
                onClick={onApply}
                disabled={disabled}
            >
                지난 기록 불러오기
            </Button>
        </div>
    )
}

export default PreviousWorkout