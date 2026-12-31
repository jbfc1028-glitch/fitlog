import {
    groupWorkoutsByDate,
    calculateDailySummary
} from './workoutUtils.js'

export function getExerciseProgress(workouts, bodyPart, exercise) {
    const filteredWorkouts = workouts.filter(workout =>
        workout.bodyPart === bodyPart &&
        workout.exercise.trim().toLowerCase() ===
        exercise.trim().toLowerCase()
    )

    const groupedWorkouts = groupWorkoutsByDate(filteredWorkouts)

    return groupedWorkouts.map(group => {
        const summary = calculateDailySummary(group.workouts)

        const weights = group.workouts.flatMap(workout =>
            workout.setGroups.map(set => Number(set.weight))
        )

        return {
            date: group.date,
            maxWeight: Math.max(0, ...weights),
            totalVolume: summary.totalVolume,
            totalSets: summary.totalSets
        }
    }).sort((a, b) => a.date.localeCompare(b.date))
}

export function calculateProgressSummary(progress) {
    if (progress.length === 0) {
        return {
            firstWeight: 0,
            latestWeight: 0,
            bestWeight: 0,
            weightChange: 0,
            growthRate: 0,
            totalDays: 0
        }
    }

    const firstWeight = progress[0].maxWeight

    const latestWeight =
        progress[progress.length - 1].maxWeight

    const bestWeight = Math.max(
        ...progress.map(item => item.maxWeight)
    )

    const weightChange = latestWeight - firstWeight

    const growthRate = firstWeight > 0
        ? Number(
            ((weightChange / firstWeight) * 100).toFixed(1)
        )
        : null

    return {
        firstWeight,
        latestWeight,
        bestWeight,
        weightChange,
        growthRate,
        totalDays: progress.length
    }
}

export function filterProgressByPeriod(
    progress,
    period,
    today = new Date()
) {
    if (period === 'all') {
        return progress
    }

    const months = Number(period)

    const startDate = new Date(
        today.getFullYear(),
        today.getMonth() - months,
        1
    )

    const lastDay = new Date(
        startDate.getFullYear(),
        startDate.getMonth() + 1,
        0
    ).getDate()

    startDate.setDate(
        Math.min(today.getDate(), lastDay)
    )

    const dateKey = [
        startDate.getFullYear(),
        String(startDate.getMonth() + 1).padStart(2, '0'),
        String(startDate.getDate()).padStart(2, '0')
    ].join('-')

    const todayKey = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, '0'),
        String(today.getDate()).padStart(2, '0')
    ].join('-')

    return progress.filter(item =>
        item.date >= dateKey &&
        item.date <= todayKey
    )
}