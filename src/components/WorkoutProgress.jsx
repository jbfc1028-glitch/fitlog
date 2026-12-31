import { useState } from 'react'
import {
    ResponsiveContainer,
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from 'recharts'
import { bodyParts } from '../lib/workoutTemplates'
import {
    getExerciseProgress,
    calculateProgressSummary,
    filterProgressByPeriod
} from '../lib/progressUtils'

function WorkoutProgress({ workouts }) {
    const [selectedPart, setSelectedPart] = useState('')
    const [selectedExercise, setSelectedExercise] = useState('')
    const [selectedPeriod, setSelectedPeriod] = useState('all')

    const availableParts = bodyParts.filter(part =>
        workouts.some(workout => workout.bodyPart === part)
    )

    const availableExercises = [
        ...new Set(
            workouts
                .filter(workout =>
                    workout.bodyPart === selectedPart
                )
                .map(workout => workout.exercise.trim())
        )
    ].sort((a, b) => a.localeCompare(b))

    const allProgress = getExerciseProgress(
        workouts,
        selectedPart,
        selectedExercise
    )

    const progress = filterProgressByPeriod(
        allProgress,
        selectedPeriod
    )

    const summary = calculateProgressSummary(progress)

    function changeBodyPart(event) {
        setSelectedPart(event.target.value)
        setSelectedExercise('')
    }

    return (
        <section className="workout-progress-section">
            <h2>운동 성장 분석</h2>
            <p>운동 종목별 중량과 성장률을 확인하세요.</p>

            <div className="progress-filters">
                <div className="form-group">
                    <label htmlFor="progress-body-part">
                        운동 부위
                    </label>

                    <select
                        id="progress-body-part"
                        value={selectedPart}
                        onChange={changeBodyPart}
                    >
                        <option value="">부위 선택</option>

                        {availableParts.map(part => (
                            <option key={part} value={part}>
                                {part}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="progress-exercise">
                        운동 종목
                    </label>

                    <select
                        id="progress-exercise"
                        value={selectedExercise}
                        onChange={event =>
                            setSelectedExercise(event.target.value)
                        }
                        disabled={!selectedPart}
                    >
                        <option value="">종목 선택</option>

                        {availableExercises.map(exercise => (
                            <option key={exercise} value={exercise}>
                                {exercise}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {selectedExercise && (
                <div className="filter-buttons">
                    {[
                        { value: '1', label: '1개월' },
                        { value: '3', label: '3개월' },
                        { value: '6', label: '6개월' },
                        { value: 'all', label: '전체' }
                    ].map(period => (
                        <button
                            key={period.value}
                            type="button"
                            className={`btn ${selectedPeriod === period.value
                                ? 'btn-primary'
                                : 'btn-secondary'
                                }`}
                            aria-pressed={
                                selectedPeriod === period.value
                            }
                            onClick={() =>
                                setSelectedPeriod(period.value)
                            }
                        >
                            {period.label}
                        </button>
                    ))}
                </div>
            )}

            {!selectedExercise ? (
                <div className="status-box">
                    <p>분석할 운동 종목을 선택해 주세요.</p>
                </div>
            ) : progress.length === 0 ? (
                <div className="status-box">
                    <p>선택한 기간에 운동 기록이 없습니다.</p>
                </div>
            ) : (
                <div className="progress-summary">
                    <h3>{selectedExercise} 성장 기록</h3>
                    <p>선택한 기간을 기준으로 계산합니다.</p>

                    <div className="progress-summary-grid">
                        <div className="progress-stat-card">
                            <span>운동 일수</span>
                            <strong>{summary.totalDays}일</strong>
                        </div>

                        <div className="progress-stat-card">
                            <span>첫 중량</span>
                            <strong>{summary.firstWeight}kg</strong>
                        </div>

                        <div className="progress-stat-card">
                            <span>최근 중량</span>
                            <strong>{summary.latestWeight}kg</strong>
                        </div>

                        <div className="progress-stat-card">
                            <span>기간 내 최고 중량</span>
                            <strong>{summary.bestWeight}kg</strong>
                        </div>

                        <div className="progress-stat-card">
                            <span>중량 변화</span>
                            <strong
                                className={
                                    summary.weightChange > 0
                                        ? 'growth-positive'
                                        : summary.weightChange < 0
                                            ? 'growth-negative'
                                            : 'growth-neutral'
                                }
                            >
                                {summary.weightChange > 0 ? '+' : ''}
                                {summary.weightChange}kg
                            </strong>
                        </div>

                        <div className="progress-stat-card">
                            <span>성장률</span>
                            <strong
                                className={
                                    summary.growthRate > 0
                                        ? 'growth-positive'
                                        : summary.growthRate < 0
                                            ? 'growth-negative'
                                            : 'growth-neutral'
                                }
                            >
                                {summary.growthRate === null
                                    ? '-'
                                    : `${summary.growthRate > 0 ? '+' : ''}${summary.growthRate}%`}
                            </strong>
                        </div>
                    </div>

                    <div className="progress-chart">
                        <h3>최고 중량 변화</h3>
                        <p>날짜별 최고 중량을 비교합니다.</p>

                        <ResponsiveContainer
                            width="100%"
                            height={280}
                        >
                            <LineChart data={progress}>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                />

                                <XAxis
                                    dataKey="date"
                                    tickFormatter={date =>
                                        date.slice(5).replace('-', '/')
                                    }
                                />

                                <YAxis
                                    unit="kg"
                                    width={65}
                                />

                                <Tooltip
                                    formatter={value => [
                                        `${value}kg`,
                                        '최고 중량'
                                    ]}
                                />

                                <Line
                                    type="monotone"
                                    dataKey="maxWeight"
                                    stroke="#16a34a"
                                    strokeWidth={3}
                                    dot={{ r: 5 }}
                                    activeDot={{ r: 7 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="progress-chart">
                        <h3>운동 볼륨 변화</h3>
                        <p>날짜별 총 운동량을 비교합니다.</p>

                        <ResponsiveContainer
                            width="100%"
                            height={280}
                        >
                            <BarChart data={progress}>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                />

                                <XAxis
                                    dataKey="date"
                                    tickFormatter={date =>
                                        date.slice(5).replace('-', '/')
                                    }
                                />

                                <YAxis
                                    unit="kg"
                                    width={80}
                                />

                                <Tooltip
                                    formatter={value => [
                                        `${Number(value).toLocaleString()}kg`,
                                        '총 운동 볼륨'
                                    ]}
                                />

                                <Bar
                                    dataKey="totalVolume"
                                    fill="#16a34a"
                                    radius={[6, 6, 0, 0]}
                                    maxBarSize={60}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}
        </section>
    )
}

export default WorkoutProgress