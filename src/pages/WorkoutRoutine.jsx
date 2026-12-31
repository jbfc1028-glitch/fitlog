
import useRoutines from '../hooks/useRoutines'
import usePreviousWorkouts from '../hooks/usePreviousWorkouts'
import PreviousWorkout from '../components/PreviousWorkout'
import SetChecklist from '../components/SetChecklist'
import RestTimer from '../components/RestTimer'
import FloatingRestTimer from '../components/FloatingRestTimer'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import {
    createRoutine,
    updateRoutine,
    deleteRoutine
} from '../lib/routineApi'
import { useNavigate } from 'react-router-dom'
import { createWorkouts } from '../lib/workoutApi'
import { useState, useEffect } from 'react'
import Button from '../components/Button'
import Input from '../components/Input'
import {
    bodyParts,
    createWorkoutTemplate
} from '../lib/workoutTemplates'
import { getErrorMessage } from '../lib/errorUtils'

function WorkoutRoutine() {
    const {
        routines,
        loading: routinesLoading,
        error: routinesError,
        refetch: refetchRoutines
    } = useRoutines()
    const [routineName, setRoutineName] = useState('')
    const [editingRoutineId, setEditingRoutineId] = useState(null)
    const [deletingRoutineId, setDeletingRoutineId] = useState(null)
    const [routineSaving, setRoutineSaving] = useState(false)
    const [routineError, setRoutineError] = useState('')
    const [routineDeleteError, setRoutineDeleteError] = useState('')
    const [routineMessage, setRoutineMessage] = useState('')
    const navigate = useNavigate()
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState('')
    const [selectedParts, setSelectedParts] = useState([])
    const [exercises, setExercises] = useState([])
    const [completedSets, setCompletedSets] = useState({})

    const [restDuration, setRestDuration] = useState(120)
    const [restRemaining, setRestRemaining] = useState(120)
    const [restEndTime, setRestEndTime] = useState(null)
    const [date, setDate] = useState(() => {
        const today = new Date()

        return [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, '0'),
            String(today.getDate()).padStart(2, '0')
        ].join('-')
    })

    const {
        loading: previousLoading,
        error: previousError,
        findPreviousWorkout
    } = usePreviousWorkouts(date)

    useEffect(() => {
        if (restEndTime === null) return

        function updateTimer() {
            const remaining = Math.max(
                0,
                Math.ceil((restEndTime - Date.now()) / 1000)
            )

            setRestRemaining(remaining)

            if (remaining === 0) {
                setRestEndTime(null)
            }
        }

        updateTimer()

        const interval = setInterval(updateTimer, 250)

        return () => clearInterval(interval)
    }, [restEndTime])

    function changeRestDuration(seconds) {
        setRestDuration(seconds)
        setRestRemaining(seconds)
        setRestEndTime(null)
    }

    function startRestTimer(seconds = restDuration) {
        setRestRemaining(seconds)
        setRestEndTime(Date.now() + seconds * 1000)
    }

    function pauseRestTimer() {
        if (restEndTime === null) return

        const remaining = Math.max(
            0,
            Math.ceil((restEndTime - Date.now()) / 1000)
        )

        setRestRemaining(remaining)
        setRestEndTime(null)
    }

    function resumeRestTimer() {
        startRestTimer(
            restRemaining > 0 ? restRemaining : restDuration
        )
    }

    function resetRestTimer() {
        setRestEndTime(null)
        setRestRemaining(restDuration)
    }

    function addRestTime() {
        if (restEndTime !== null) {
            const newEndTime =
                Math.max(Date.now(), restEndTime) + 30000

            setRestEndTime(newEndTime)
            setRestRemaining(
                Math.ceil((newEndTime - Date.now()) / 1000)
            )
        } else {
            setRestRemaining(prev => prev + 30)
        }
    }

    function loadRoutine(routine) {
        if (submitting || routineSaving || deletingRoutineId) return

        if (exercises.length > 0) {
            const confirmed = window.confirm(
                '현재 작성 중인 운동이 선택한 루틴으로 변경됩니다. 계속하시겠습니까?'
            )

            if (!confirmed) return
        }

        setCompletedSets({})
        setSelectedParts([...routine.bodyParts])

        setExercises(
            routine.exercises.map((item) => ({
                id: crypto.randomUUID(),
                bodyPart: item.bodyPart,
                exercise: item.exercise,
                memo: '',
                setGroups: [
                    {
                        id: crypto.randomUUID(),
                        weight: '',
                        reps: '',
                        sets: '1'
                    }
                ]
            }))
        )

        setError('')
        setRoutineError('')
        setRoutineMessage('')
        setRoutineName('')
        setEditingRoutineId(null)
    }
    function handleEditRoutine(routine) {
        if (submitting || routineSaving || deletingRoutineId) return

        if (exercises.length > 0) {
            const confirmed = window.confirm(
                '현재 작성 중인 운동을 변경하시겠습니까?'
            )

            if (!confirmed) return
        }

        setEditingRoutineId(routine.id)
        setRoutineName(routine.name)
        setCompletedSets({})
        setSelectedParts([...routine.bodyParts])

        setExercises(
            routine.exercises.map((item) => ({
                id: crypto.randomUUID(),
                bodyPart: item.bodyPart,
                exercise: item.exercise,
                memo: '',
                setGroups: [
                    {
                        id: crypto.randomUUID(),
                        weight: '',
                        reps: '',
                        sets: '1'
                    }
                ]
            }))
        )

        setError('')
        setRoutineError('')
        setRoutineMessage('')
    }

    async function handleDeleteRoutine(routine) {
        if (submitting || routineSaving || deletingRoutineId) return

        const confirmed = window.confirm(
            `${routine.name} 루틴을 삭제하시겠습니까?`
        )

        if (!confirmed) return

        setDeletingRoutineId(routine.id)
        setRoutineDeleteError('')
        setRoutineError('')
        setRoutineMessage('')

        try {
            await deleteRoutine(routine.id)

            if (editingRoutineId === routine.id) {
                setEditingRoutineId(null)
                setRoutineName('')
            }

            await refetchRoutines()
        } catch (error) {
            setRoutineDeleteError(getErrorMessage(error))
        } finally {
            setDeletingRoutineId(null)
        }
    }
    function toggleBodyPart(part) {
        if (selectedParts.includes(part)) {
            const confirmed = window.confirm(
                `${part} 운동을 루틴에서 제외하시겠습니까?`
            )

            if (!confirmed) return

            exercises
                .filter(item => item.bodyPart === part)
                .forEach(item => resetExerciseCompletion(item.id))

            setSelectedParts((prev) =>
                prev.filter((item) => item !== part)
            )

            setExercises((prev) =>
                prev.filter((item) => item.bodyPart !== part)
            )
        } else {
            setSelectedParts((prev) => [...prev, part])

            setExercises((prev) => [
                ...prev,
                ...createWorkoutTemplate(part)
            ])
        }
    }

    function changeExercise(id, field, value) {
        if (field === 'exercise') {
            resetExerciseCompletion(id)
        }

        setExercises(prev =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, [field]: value }
                    : item
            )
        )
    }

    function removeExercise(id) {
        resetExerciseCompletion(id)

        setExercises(prev => prev.filter(item => item.id !== id))
    }

    function addExercise(part) {
        const newExercise = {
            id: crypto.randomUUID(),
            bodyPart: part,
            exercise: '',
            memo: '',
            setGroups: [
                {
                    id: crypto.randomUUID(),
                    weight: '',
                    reps: '',
                    sets: '1'
                }
            ]
        }

        setExercises((prev) => [...prev, newExercise])
    }

    function applyPreviousWorkout(exerciseId, previousWorkout) {
        if (!previousWorkout || submitting || routineSaving || deletingRoutineId) return

        const target = exercises.find(
            item => item.id === exerciseId
        )

        if (!target) return

        if (target.setGroups.some(hasSetInput)) {
            const confirmed = window.confirm(
                '현재 입력한 세트 구성을 지난 운동 기록으로 변경하시겠습니까?'
            )

            if (!confirmed) return
        }

        resetExerciseCompletion(exerciseId)

        setExercises(prev =>
            prev.map(item =>
                item.id === exerciseId
                    ? {
                        ...item,
                        setGroups: previousWorkout.setGroups.map(group => ({
                            id: crypto.randomUUID(),
                            weight: String(group.weight),
                            reps: String(group.reps),
                            sets: String(group.sets)
                        }))
                    }
                    : item
            )
        )

        setError('')
    }

    function resetExerciseCompletion(exerciseId) {
        const prefix = `${exerciseId}-`

        setCompletedSets(prev =>
            Object.fromEntries(
                Object.entries(prev).filter(
                    ([key]) => !key.startsWith(prefix)
                )
            )
        )
    }

    function resetGroupCompletion(exerciseId, groupId) {
        const prefix = `${exerciseId}-${groupId}-`

        setCompletedSets(prev =>
            Object.fromEntries(
                Object.entries(prev).filter(
                    ([key]) => !key.startsWith(prefix)
                )
            )
        )
    }

    function getCompletedSetCount(exerciseId, group) {
        const setCount = Number(group.sets)

        if (
            !Number.isInteger(setCount) ||
            setCount < 1 ||
            setCount > 100
        ) {
            return 0
        }

        return Array.from(
            { length: setCount },
            (_, index) => index
        ).filter(index =>
            completedSets[`${exerciseId}-${group.id}-${index}`]
        ).length
    }

    function toggleSetComplete(exerciseId, groupId, setIndex) {
        const setKey = `${exerciseId}-${groupId}-${setIndex}`

        const isCompleted = !!completedSets[setKey]

        setCompletedSets(prev => ({
            ...prev,
            [setKey]: !prev[setKey]
        }))

        if (!isCompleted) {
            startRestTimer()
        }
    }

    function changeSet(exerciseId, groupId, field, value) {
        resetGroupCompletion(exerciseId, groupId)

        setExercises(prev =>
            prev.map((item) =>
                item.id === exerciseId
                    ? {
                        ...item,
                        setGroups: item.setGroups.map((group) =>
                            group.id === groupId
                                ? { ...group, [field]: value }
                                : group
                        )
                    }
                    : item
            )
        )
    }

    function addSetGroup(exerciseId) {
        const newGroup = {
            id: crypto.randomUUID(),
            weight: '',
            reps: '',
            sets: '1'
        }

        setExercises((prev) =>
            prev.map((item) =>
                item.id === exerciseId
                    ? {
                        ...item,
                        setGroups: [...item.setGroups, newGroup]
                    }
                    : item
            )
        )
    }

    function removeSetGroup(exerciseId, groupId) {
        resetGroupCompletion(exerciseId, groupId)

        setExercises(prev =>
            prev.map((item) =>
                item.id === exerciseId &&
                    item.setGroups.length > 1
                    ? {
                        ...item,
                        setGroups: item.setGroups.filter(
                            (group) => group.id !== groupId
                        )
                    }
                    : item
            )
        )
    }
    function hasSetInput(group) {
        return (
            String(group.weight).trim() !== '' ||
            String(group.reps).trim() !== '' ||
            String(group.sets) !== '1'
        )
    }
    async function handleSaveRoutine() {
        if (routineSaving || submitting || deletingRoutineId) return

        setRoutineError('')
        setRoutineMessage('')

        if (!routineName.trim()) {
            setRoutineError('루틴 이름을 입력해 주세요.')
            return
        }

        if (exercises.length === 0) {
            setRoutineError('최소 한 종목의 운동을 추가해 주세요.')
            return
        }

        if (exercises.some(item => !item.exercise.trim())) {
            setRoutineError('모든 운동 이름을 입력해 주세요.')
            return
        }

        setRoutineSaving(true)

        try {
            const form = {
                name: routineName,
                bodyParts: [
                    ...new Set(exercises.map(item => item.bodyPart))
                ],
                exercises
            }

            if (editingRoutineId) {
                await updateRoutine(editingRoutineId, form)
                setRoutineMessage('루틴이 수정되었습니다!')
            } else {
                await createRoutine(form)
                setRoutineMessage('나만의 루틴이 저장되었습니다!')
            }

            setEditingRoutineId(null)
            setRoutineName('')

            await refetchRoutines()

        } catch (error) {
            setRoutineError(getErrorMessage(error))
        } finally {
            setRoutineSaving(false)
        }
    }
    async function handleSave() {

        if (submitting) return

        setError('')

        if (!date) {
            setError('운동 날짜를 선택해 주세요.')
            return
        }

        const forms = []

        for (const item of exercises) {
            const activeGroups = item.setGroups
                .map(group => ({
                    ...group,
                    sets: getCompletedSetCount(item.id, group)
                }))
                .filter(group => group.sets > 0)

            if (activeGroups.length === 0) continue

            if (!item.exercise.trim()) {
                setError('운동 이름을 입력해 주세요.')
                return
            }

            for (const group of activeGroups) {
                const weight = Number(group.weight)
                const reps = Number(group.reps)
                const sets = Number(group.sets)

                if (
                    String(group.weight).trim() === '' ||
                    !Number.isFinite(weight) ||
                    weight < 0
                ) {
                    setError(
                        `${item.exercise}: 무게는 0kg 이상으로 입력해 주세요.`
                    )
                    return
                }

                if (!Number.isInteger(reps) || reps < 1) {
                    setError(
                        `${item.exercise}: 반복 횟수를 올바르게 입력해 주세요.`
                    )
                    return
                }

                if (!Number.isInteger(sets) || sets < 1) {
                    setError(
                        `${item.exercise}: 세트 수를 올바르게 입력해 주세요.`
                    )
                    return
                }
            }

            forms.push({
                date,
                bodyPart: item.bodyPart,
                exercise: item.exercise,
                memo: item.memo,
                setGroups: activeGroups
            })
        }

        if (forms.length === 0) {
            setError('최소 한 세트 이상 운동을 완료해 주세요.')
            return
        }

        const confirmed = window.confirm(
            `총 ${forms.length}개의 운동 기록을 저장하시겠습니까?`
        )

        if (!confirmed) return

        setSubmitting(true)

        try {
            await createWorkouts(forms)
            navigate('/workouts')
        } catch (error) {
            setError(getErrorMessage(error))
        } finally {
            setSubmitting(false)
        }
    }
    function calculateCompletedSets(item) {
        return item.setGroups.reduce(
            (total, group) =>
                total + getCompletedSetCount(item.id, group),
            0
        )
    }

    function calculateCompletedVolume(item) {
        return item.setGroups.reduce(
            (total, group) =>
                total +
                Number(group.weight) *
                Number(group.reps) *
                getCompletedSetCount(item.id, group),
            0
        )
    }

    function calculateSets(item) {
        return item.setGroups
            .filter(hasSetInput)
            .reduce(
                (total, group) => total + Number(group.sets),
                0
            )
    }

    function calculateVolume(item) {
        return item.setGroups.reduce(
            (total, group) =>
                total +
                Number(group.weight) *
                Number(group.reps) *
                Number(group.sets),
            0
        )
    }

    const totalSets = exercises.reduce(
        (total, item) => total + calculateSets(item),
        0
    )

    const totalVolume = exercises.reduce(
        (total, item) => total + calculateVolume(item),
        0
    )

    const totalCompletedSets = exercises.reduce(
        (total, item) => total + calculateCompletedSets(item),
        0
    )

    const totalCompletedVolume = exercises.reduce(
        (total, item) => total + calculateCompletedVolume(item),
        0
    )

    const workoutProgress = totalSets > 0
        ? Math.round(totalCompletedSets / totalSets * 100)
        : 0

    return (
        <div>
            <h1>오늘의 운동 루틴</h1>
            <p>오늘 운동할 부위를 선택해 주세요.</p>

            <RestTimer
                duration={restDuration}
                remaining={restRemaining}
                running={restEndTime !== null}
                onChangeDuration={changeRestDuration}
                onStart={resumeRestTimer}
                onPause={pauseRestTimer}
                onReset={resetRestTimer}
                onAddTime={addRestTime}
            />

            {selectedParts.length > 0 && (
                <>
                    <FloatingRestTimer
                        remaining={restRemaining}
                        running={restEndTime !== null}
                        onStart={resumeRestTimer}
                        onPause={pauseRestTimer}
                        onReset={resetRestTimer}
                        onAddTime={addRestTime}
                    />

                    <div className="floating-rest-spacer" />
                </>
            )}

            <section className="saved-routines-section">
                <h2>나의 저장된 루틴</h2>

                {routineDeleteError && (
                    <div className="form-error-alert" role="alert">
                        <strong>루틴 삭제 실패</strong>
                        <p>{routineDeleteError}</p>
                    </div>
                )}

                {routinesLoading ? (
                    <Loading message="루틴을 불러오는 중입니다." />
                ) : routinesError ? (
                    <ErrorState
                        message={routinesError}
                        onRetry={refetchRoutines}
                    />
                ) : routines.length === 0 ? (
                    <p>아직 저장된 루틴이 없습니다.</p>
                ) : (
                    <div className="saved-routines-grid">
                        {routines.map((routine) => (
                            <article
                                className="saved-routine-card"
                                key={routine.id}
                            >
                                <h3>{routine.name}</h3>

                                <p>{routine.bodyParts.join(' + ')}</p>

                                <p>
                                    총 {routine.exercises.length}개 운동 종목
                                </p>

                                <Button
                                    onClick={() => loadRoutine(routine)}
                                    disabled={submitting || routineSaving || !!deletingRoutineId}
                                >
                                    루틴 불러오기
                                </Button>

                                <div className="routine-card-actions">
                                    <Button
                                        variant="secondary"
                                        onClick={() => handleEditRoutine(routine)}
                                        disabled={submitting || routineSaving || !!deletingRoutineId}
                                    >
                                        루틴 수정
                                    </Button>

                                    <Button
                                        variant="danger"
                                        onClick={() => handleDeleteRoutine(routine)}
                                        disabled={submitting || routineSaving || !!deletingRoutineId}
                                    >
                                        {deletingRoutineId === routine.id
                                            ? '삭제 중...'
                                            : '루틴 삭제'}
                                    </Button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            <Input
                label="운동 날짜"
                name="routine-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
            />

            <div className="filter-buttons">
                {bodyParts.map((part) => (
                    <Button
                        key={part}
                        variant={
                            selectedParts.includes(part)
                                ? 'primary'
                                : 'secondary'
                        }
                        onClick={() => toggleBodyPart(part)}
                    >
                        {part}
                    </Button>
                ))}
            </div>

            {selectedParts.length === 0 && (
                <div className="status-box">
                    <h3>운동 부위를 선택해 주세요.</h3>
                    <p>
                        선택한 부위의 기본 운동이 자동으로 추가됩니다.
                    </p>
                </div>
            )}

            {selectedParts.map((part) => (
                <section className="stats-section" key={part}>
                    <h2>{part} 운동</h2>

                    {exercises
                        .filter((item) => item.bodyPart === part)
                        .map((item) => (
                            <article
                                className="workout-card"
                                key={item.id}
                                style={{ marginTop: '16px' }}
                            >
                                <div className="workout-card-top">
                                    <span className="body-part">
                                        {item.bodyPart}
                                    </span>

                                    <Button
                                        variant="danger"
                                        onClick={() => removeExercise(item.id)}
                                    >
                                        운동 삭제
                                    </Button>
                                </div>

                                <Input
                                    label="운동 이름"
                                    name={`exercise-${item.id}`}
                                    value={item.exercise}
                                    onChange={(e) =>
                                        changeExercise(
                                            item.id,
                                            'exercise',
                                            e.target.value
                                        )
                                    }
                                    placeholder="운동 이름"
                                />

                                {previousLoading ? (
                                    <p>지난 운동 기록 조회 중...</p>
                                ) : previousError ? (
                                    <p className="error-message">
                                        {previousError}
                                    </p>
                                ) : (
                                    <PreviousWorkout
                                        workout={findPreviousWorkout(
                                            item.bodyPart,
                                            item.exercise
                                        )}
                                        onApply={() =>
                                            applyPreviousWorkout(
                                                item.id,
                                                findPreviousWorkout(
                                                    item.bodyPart,
                                                    item.exercise
                                                )
                                            )
                                        }
                                        disabled={submitting || routineSaving || !!deletingRoutineId}
                                    />
                                )}

                                {item.setGroups.map((group, index) => (
                                    <div
                                        className="set-group"
                                        key={group.id}
                                    >
                                        <div className="set-group-header">
                                            <h3>구성 {index + 1}</h3>

                                            <Button
                                                variant="danger"
                                                disabled={item.setGroups.length === 1}
                                                onClick={() =>
                                                    removeSetGroup(item.id, group.id)
                                                }
                                            >
                                                삭제
                                            </Button>
                                        </div>

                                        <div className="routine-set-inputs">
                                            <Input
                                                label="무게 (kg)"
                                                name={`weight-${group.id}`}
                                                type="number"
                                                min={0}
                                                step="any"
                                                value={group.weight}
                                                onChange={(e) =>
                                                    changeSet(
                                                        item.id,
                                                        group.id,
                                                        'weight',
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="80"
                                            />

                                            <Input
                                                label="반복 횟수"
                                                name={`reps-${group.id}`}
                                                type="number"
                                                min={1}
                                                step={1}
                                                value={group.reps}
                                                onChange={(e) =>
                                                    changeSet(
                                                        item.id,
                                                        group.id,
                                                        'reps',
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="5"
                                            />

                                            <Input
                                                label="세트 수"
                                                name={`sets-${group.id}`}
                                                type="number"
                                                min={1}
                                                step={1}
                                                value={group.sets}
                                                onChange={(e) =>
                                                    changeSet(
                                                        item.id,
                                                        group.id,
                                                        'sets',
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </div>

                                        <p>
                                            볼륨: {
                                                (
                                                    Number(group.weight) *
                                                    Number(group.reps) *
                                                    Number(group.sets)
                                                ).toLocaleString()
                                            } kg
                                        </p>

                                        <SetChecklist
                                            exerciseId={item.id}
                                            group={group}
                                            completedSets={completedSets}
                                            onToggle={toggleSetComplete}
                                        />
                                    </div>
                                ))}

                                <div className="add-set-button">
                                    <Button
                                        variant="secondary"
                                        onClick={() => addSetGroup(item.id)}
                                    >
                                        + 세트 구성 추가
                                    </Button>
                                </div>

                                <Input
                                    label="운동 메모"
                                    name={`memo-${item.id}`}
                                    value={item.memo}
                                    onChange={(e) =>
                                        changeExercise(
                                            item.id,
                                            'memo',
                                            e.target.value
                                        )
                                    }
                                    placeholder="오늘의 운동 소감"
                                />

                                <div className="volume-preview">
                                    <h3>운동 세트 수</h3>
                                    <strong>{calculateSets(item)}세트</strong>

                                    <h3>운동 볼륨</h3>
                                    <strong>
                                        {calculateVolume(item).toLocaleString()} kg
                                    </strong>
                                </div>
                            </article>
                        ))}

                    <div style={{ marginTop: '16px' }}>
                        <Button
                            variant="secondary"
                            onClick={() => addExercise(part)}
                        >
                            + {part} 운동 추가
                        </Button>
                    </div>
                </section>
            ))}

            {selectedParts.length > 0 && (
                <div
                    className="volume-preview"
                    style={{ marginTop: '24px' }}
                >
                    <h2>오늘의 운동 요약</h2>

                    <h3>선택한 운동 부위</h3>
                    <strong>{selectedParts.join(' + ')}</strong>


                    <h3>총 운동 종목</h3>
                    <strong>{exercises.length}개</strong>

                    <div className="workout-summary-grid">
                        <div>
                            <h3>계획한 세트</h3>
                            <strong>{totalSets}세트</strong>
                        </div>

                        <div>
                            <h3>완료한 세트</h3>
                            <strong>{totalCompletedSets}세트</strong>
                        </div>

                        <div>
                            <h3>계획한 볼륨</h3>
                            <strong>{totalVolume.toLocaleString()} kg</strong>
                        </div>

                        <div>
                            <h3>완료한 볼륨</h3>
                            <strong>{totalCompletedVolume.toLocaleString()} kg</strong>
                        </div>
                    </div>

                    <div className="workout-progress">
                        <h3>오늘의 운동 진행률</h3>
                        <strong>{workoutProgress}%</strong>

                        <div className="set-progress-track">
                            <div
                                className="set-progress-fill"
                                style={{ width: `${Math.min(100, Math.max(0, workoutProgress))}%` }}
                            />
                        </div>
                    </div>
                    {error && (
                        <div className="form-error-alert" role="alert">
                            <strong>운동 기록 오류</strong>
                            <p>{error}</p>
                        </div>
                    )}

                    <Button
                        onClick={handleSave}
                        disabled={submitting || routineSaving}
                    >
                        {submitting
                            ? '운동 기록 저장 중...'
                            : '운동 완료 및 저장'}
                    </Button>
                    <div className="routine-save-box">
                        <h2>
                            {editingRoutineId
                                ? '나만의 루틴 수정'
                                : '나만의 루틴 저장'}
                        </h2>

                        <p>
                            {editingRoutineId
                                ? '운동 이름과 종목을 변경한 후 수정 내용을 저장해 주세요.'
                                : '현재 운동 종목을 저장하고 다음 운동 때 다시 사용할 수 있습니다.'}
                        </p>

                        <Input
                            label="루틴 이름"
                            name="routine-name"
                            value={routineName}
                            onChange={(e) => {
                                setRoutineName(e.target.value)
                                setRoutineError('')
                                setRoutineMessage('')
                            }}
                            placeholder="예: DAY 1 - 가슴 삼두"
                            disabled={routineSaving}
                        />

                        {routineError && (
                            <div className="form-error-alert" role="alert">
                                <strong>루틴 처리 오류</strong>
                                <p>{routineError}</p>
                            </div>
                        )}

                        {routineMessage && (
                            <p className="success-message" role="status">
                                {routineMessage}
                            </p>
                        )}

                        <Button
                            variant="secondary"
                            onClick={handleSaveRoutine}
                            disabled={routineSaving || submitting || !!deletingRoutineId}
                        >
                            {routineSaving
                                ? '루틴 저장 중...'
                                : editingRoutineId
                                    ? '루틴 수정 완료'
                                    : '나만의 루틴 저장'}
                        </Button>

                        {editingRoutineId && (
                            <Button
                                variant="danger"
                                disabled={routineSaving || submitting || !!deletingRoutineId}
                                onClick={() => {
                                    setEditingRoutineId(null)
                                    setRoutineName('')
                                    setRoutineError('')
                                    setRoutineMessage('')
                                }}
                            >
                                루틴 수정 취소
                            </Button>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default WorkoutRoutine
