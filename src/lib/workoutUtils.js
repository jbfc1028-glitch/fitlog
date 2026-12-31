export function groupWorkoutsByDate(workouts) {
    const grouped = {}

    workouts.forEach(workout => {
        if (!grouped[workout.date]) {
            grouped[workout.date] = []
        }

        grouped[workout.date].push(workout)
    })

    return Object.entries(grouped)
        .sort(([dateA], [dateB]) =>
            dateB.localeCompare(dateA)
        )
        .map(([date, workouts]) => ({
            date,
            workouts
        }))
}

export function calculateDailySummary(workouts) {
    const totalExercises = workouts.length

    const bodyParts = [
        ...new Set(workouts.map(workout => workout.bodyPart))
    ]

    const totalSets = workouts.reduce((total, workout) => {
        return total + workout.setGroups.reduce((sum, group) => {
            return sum + Number(group.sets)
        }, 0)
    }, 0)

    const totalVolume = workouts.reduce((total, workout) => {
        return total + workout.setGroups.reduce((sum, group) => {
            return sum
                + Number(group.weight)
                * Number(group.reps)
                * Number(group.sets)
        }, 0)
    }, 0)

    return {
        totalExercises,
        bodyParts,
        totalSets,
        totalVolume
    }
}

export function calculateMonthlySummary(workouts, year, month) {
    const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`

    const monthlyWorkouts = workouts.filter(workout =>
        workout.date.startsWith(`${monthPrefix}-`)
    )

    const totalDays = new Set(
        monthlyWorkouts.map(workout => workout.date)
    ).size

    const daysInMonth = new Date(year, month + 1, 0).getDate()

    const attendanceRate = Number(
        ((totalDays / daysInMonth) * 100).toFixed(1)
    )

    const summary = calculateDailySummary(monthlyWorkouts)

    return {
        ...summary,
        totalDays,
        daysInMonth,
        attendanceRate
    }
}