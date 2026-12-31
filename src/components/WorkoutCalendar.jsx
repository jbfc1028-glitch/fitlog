import { useState } from 'react'
import Button from './Button'
import DailyWorkoutCard from './DailyWorkoutCard'
import { formatDate, getCalendarDays } from '../lib/calendarUtils'
import {
    groupWorkoutsByDate,
    calculateMonthlySummary
} from '../lib/workoutUtils'

const weekdays = ['일', '월', '화', '수', '목', '금', '토']

function WorkoutCalendar({ workouts }) {
    const [currentMonth, setCurrentMonth] = useState(() => {
        const today = new Date()

        return new Date(
            today.getFullYear(),
            today.getMonth(),
            1
        )
    })

    const [selectedDate, setSelectedDate] = useState(() => {
        const today = new Date()

        return formatDate(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        )
    })

    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()

    const calendarDays = getCalendarDays(year, month)

    const groupedWorkouts = groupWorkoutsByDate(workouts)

    const workoutsByDate = Object.fromEntries(
        groupedWorkouts.map(group => [
            group.date,
            group.workouts
        ])
    )

    const monthlySummary = calculateMonthlySummary(
        workouts,
        year,
        month
    )

    const selectedWorkouts = workoutsByDate[selectedDate] || []

    function changeMonth(amount) {
        setCurrentMonth(prev =>
            new Date(
                prev.getFullYear(),
                prev.getMonth() + amount,
                1
            )
        )

        setSelectedDate('')
    }

    function goToToday() {
        const today = new Date()

        setCurrentMonth(
            new Date(
                today.getFullYear(),
                today.getMonth(),
                1
            )
        )

        setSelectedDate(
            formatDate(
                today.getFullYear(),
                today.getMonth(),
                today.getDate()
            )
        )
    }

    return (
        <section className="workout-calendar">
            <div className="calendar-header">
                <Button
                    variant="secondary"
                    onClick={() => changeMonth(-1)}
                >
                    이전
                </Button>

                <h2>{year}년 {month + 1}월</h2>

                <Button
                    variant="secondary"
                    onClick={() => changeMonth(1)}
                >
                    다음
                </Button>
            </div>

            <div className="calendar-today-button">
                <Button
                    variant="secondary"
                    onClick={goToToday}
                >
                    오늘로 이동
                </Button>
            </div>

            <div className="calendar-grid">
                {weekdays.map(day => (
                    <div
                        key={day}
                        className="calendar-weekday"
                    >
                        {day}
                    </div>
                ))}

                {calendarDays.map((cell, index) => {
                    if (!cell) {
                        return (
                            <div
                                key={`empty-${index}`}
                                className="calendar-empty"
                            />
                        )
                    }

                    const dailyWorkouts =
                        workoutsByDate[cell.date] || []

                    const bodyParts = [
                        ...new Set(
                            dailyWorkouts.map(
                                workout => workout.bodyPart
                            )
                        )
                    ]

                    return (
                        <button
                            key={cell.date}
                            type="button"
                            className={`calendar-day
                                ${dailyWorkouts.length > 0
                                    ? 'has-workout'
                                    : ''}
                                ${selectedDate === cell.date
                                    ? 'selected'
                                    : ''}
                            `}
                            onClick={() =>
                                setSelectedDate(cell.date)
                            }
                            aria-pressed={
                                selectedDate === cell.date
                            }
                        >
                            <strong>{cell.day}</strong>

                            {bodyParts.length > 0 && (
                                <span>
                                    {bodyParts.join(' + ')}
                                </span>
                            )}
                        </button>
                    )
                })}
            </div>

            <div className="calendar-monthly-summary">
                <div>
                    <span>운동 일수</span>
                    <strong>
                        {monthlySummary.totalDays}일
                    </strong>
                </div>

                <div>
                    <span>운동 종목</span>
                    <strong>
                        {monthlySummary.totalExercises}개
                    </strong>
                </div>

                <div>
                    <span>총 세트</span>
                    <strong>
                        {monthlySummary.totalSets}세트
                    </strong>
                </div>

                <div>
                    <span>총 볼륨</span>
                    <strong>
                        {monthlySummary.totalVolume.toLocaleString()} kg
                    </strong>
                </div>
                        </div>

            <div className="calendar-attendance">
                <div className="calendar-attendance-header">
                    <h3>월별 운동 출석률</h3>
                    <strong>
                        {monthlySummary.attendanceRate}%
                    </strong>
                </div>

                <div
                    className="calendar-attendance-track"
                    role="progressbar"
                    aria-label="월별 운동 출석률"
                    aria-valuenow={monthlySummary.attendanceRate}
                    aria-valuemin={0}
                    aria-valuemax={100}
                >
                    <div
                        className="calendar-attendance-fill"
                        style={{
                            width: `${monthlySummary.attendanceRate}%`
                        }}
                    />
                </div>

                <p>
                    {monthlySummary.daysInMonth}일 중{' '}
                    {monthlySummary.totalDays}일 운동
                </p>
            </div>

            <div className="calendar-selected-workout">
                {selectedDate ? (
                    selectedWorkouts.length > 0 ? (
                        <DailyWorkoutCard
                            date={selectedDate}
                            workouts={selectedWorkouts}
                        />
                    ) : (
                        <div className="status-box">
                            <h3>{selectedDate}</h3>
                            <p>운동 기록이 없습니다.</p>
                        </div>
                    )
                ) : (
                    <div className="status-box">
                        <p>날짜를 선택해 주세요.</p>
                    </div>
                )}
            </div>
        </section>
    )
}

export default WorkoutCalendar