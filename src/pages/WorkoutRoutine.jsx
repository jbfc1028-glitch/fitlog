
import { useNavigate } from 'react-router-dom'
import { createWorkouts } from '../lib/workoutApi'
import { useState } from 'react'
import Button from '../components/Button'
import Input from '../components/Input'
import {
  bodyParts,
  createWorkoutTemplate
} from '../lib/workoutTemplates'

function WorkoutRoutine() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [selectedParts, setSelectedParts] = useState([])
  const [exercises, setExercises] = useState([])
  const [date, setDate] = useState(() => {
    const today = new Date()

    return [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-')
  })

  function toggleBodyPart(part) {
    if (selectedParts.includes(part)) {
      const confirmed = window.confirm(
        `${part} 운동을 루틴에서 제외하시겠습니까?`
      )

      if (!confirmed) return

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
    setExercises((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, [field]: value }
          : item
      )
    )
  }

  function removeExercise(id) {
    setExercises((prev) =>
      prev.filter((item) => item.id !== id)
    )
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

  function changeSet(exerciseId, groupId, field, value) {
    setExercises((prev) =>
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
    setExercises((prev) =>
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

async function handleSave() {
  if (submitting) return

  setError('')

  if (!date) {
    setError('운동 날짜를 선택해 주세요.')
    return
  }

  const forms = []

  for (const item of exercises) {
    const activeGroups = item.setGroups.filter(hasSetInput)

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
    setError('최소 한 종목의 운동 기록을 입력해 주세요.')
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
    setError(
      error.message || '운동 기록 저장에 실패했습니다.'
    )
  } finally {
    setSubmitting(false)
  }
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

  return (
    <div>
      <h1>오늘의 운동 루틴</h1>
      <p>오늘 운동할 부위를 선택해 주세요.</p>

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

          <h3>총 세트 수</h3>
          <strong>{totalSets}세트</strong>

          <h3>총 운동 볼륨</h3>
          <strong>{totalVolume.toLocaleString()} kg</strong>
          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
        )}

        <Button
          onClick={handleSave}
          disabled={submitting}
        >
          {submitting
            ? '운동 기록 저장 중...'
            : '운동 완료 및 저장'}
        </Button>
        </div>
      )}
    </div>
  )
}

export default WorkoutRoutine
