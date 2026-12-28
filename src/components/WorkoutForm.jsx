import { useState } from 'react'
import Input from './Input'
import Select from './Select'
import Button from './Button'

const bodyParts = [
  '가슴', '등', '하체', '어깨', '팔', '복근', '기타'
]

function WorkoutForm({
  initialValues = {},
  onSubmit,
  submitLabel = '저장하기',
  isSubmitting = false
}) {
  const [form, setForm] = useState({
    date: '',
    bodyPart: '',
    exercise: '',
    memo: '',
    setGroups: [
      { id: 1, weight: '', reps: '', sets: '' }
    ],
    ...initialValues
  })

  const [errors, setErrors] = useState({})

  function clearError(name) {
    setErrors((prev) => ({
      ...prev,
      [name]: ''
    }))
  }

  function handleChange(e) {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value
    }))

    clearError(name)
  }

  function handleSetChange(id, field, value) {
    setForm((prev) => ({
      ...prev,
      setGroups: prev.setGroups.map((group) =>
        group.id === id
          ? { ...group, [field]: value }
          : group
      )
    }))

    clearError(`${field}-${id}`)
  }

  function addSetGroup() {
    const newGroup = {
      id: crypto.randomUUID(),
      weight: '',
      reps: '',
      sets: '1'
    }

    setForm((prev) => ({
      ...prev,
      setGroups: [...prev.setGroups, newGroup]
    }))
  }

  function removeSetGroup(id) {
    setForm((prev) => {
      if (prev.setGroups.length === 1) return prev

      return {
        ...prev,
        setGroups: prev.setGroups.filter(
          (group) => group.id !== id
        )
      }
    })
  }

  function validate() {
    const newErrors = {}

    if (!form.date) {
      newErrors.date = '운동 날짜를 선택해 주세요.'
    }

    if (!bodyParts.includes(form.bodyPart)) {
      newErrors.bodyPart = '운동 부위를 선택해 주세요.'
    }

    if (!form.exercise.trim()) {
      newErrors.exercise = '운동 이름을 입력해 주세요.'
    }

    form.setGroups.forEach((group) => {
      const weight = Number(group.weight)
      const reps = Number(group.reps)
      const sets = Number(group.sets)

      if (
        String(group.weight).trim() === '' ||
        !Number.isFinite(weight) ||
        weight < 0
      ) {
        newErrors[`weight-${group.id}`] =
          '무게는 0kg 이상으로 입력해 주세요.'
      }

      if (!Number.isInteger(reps) || reps < 1) {
        newErrors[`reps-${group.id}`] =
          '반복 횟수는 1 이상의 정수여야 합니다.'
      }

      if (!Number.isInteger(sets) || sets < 1) {
        newErrors[`sets-${group.id}`] =
          '세트 수는 1 이상의 정수여야 합니다.'
      }
    })

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (isSubmitting) return

    if (!validate()) return

    onSubmit(form)
  }

  const totalVolume = form.setGroups.reduce(
    (total, group) =>
      total +
      Number(group.weight) *
      Number(group.reps) *
      Number(group.sets),
    0
  )

  const totalSets = form.setGroups.reduce(
    (total, group) => total + Number(group.sets),
    0
  )

  return (
    <form
      className="workout-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <fieldset
        disabled={isSubmitting}
        style={{ border: 'none', padding: 0, minWidth: 0 }}
      >
        <Input
          label="운동 날짜"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          error={errors.date}
          required
        />

        <Select
          label="운동 부위"
          name="bodyPart"
          value={form.bodyPart}
          onChange={handleChange}
          options={bodyParts}
          error={errors.bodyPart}
          required
        />

        <Input
          label="운동 이름"
          name="exercise"
          value={form.exercise}
          onChange={handleChange}
          placeholder="예: 벤치프레스"
          error={errors.exercise}
          required
        />

        <h2>세트 구성</h2>

        {form.setGroups.map((group, index) => (
          <div className="set-group" key={group.id}>
            <div className="set-group-header">
              <h3>구성 {index + 1}</h3>

              <Button
                variant="danger"
                onClick={() => removeSetGroup(group.id)}
                disabled={form.setGroups.length === 1}
              >
                삭제
              </Button>
            </div>

            <Input
              label="무게 (kg)"
              name={`weight-${group.id}`}
              type="number"
              value={group.weight}
              onChange={(e) =>
                handleSetChange(
                  group.id, 'weight', e.target.value
                )
              }
              placeholder="예: 82.5"
              min={0}
              step="any"
              error={errors[`weight-${group.id}`]}
              required
            />

            <Input
              label="반복 횟수"
              name={`reps-${group.id}`}
              type="number"
              value={group.reps}
              onChange={(e) =>
                handleSetChange(
                  group.id, 'reps', e.target.value
                )
              }
              placeholder="예: 3"
              min={1}
              step={1}
              error={errors[`reps-${group.id}`]}
              required
            />

            <Input
              label="세트 수"
              name={`sets-${group.id}`}
              type="number"
              value={group.sets}
              onChange={(e) =>
                handleSetChange(
                  group.id, 'sets', e.target.value
                )
              }
              placeholder="예: 3"
              min={1}
              step={1}
              error={errors[`sets-${group.id}`]}
              required
            />
          </div>
        ))}

        <div className="add-set-button">
          <Button
            variant="secondary"
            onClick={addSetGroup}
          >
            + 세트 구성 추가
          </Button>
        </div>

        <Input
          label="운동 메모"
          name="memo"
          value={form.memo}
          onChange={handleChange}
          placeholder="오늘의 운동 소감"
        />

        <div className="volume-preview">
          <h3>총 세트 수</h3>
          <strong>{totalSets}세트</strong>

          <h3>총 운동 볼륨</h3>
          <strong>{totalVolume.toLocaleString()} kg</strong>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
        >
          {submitLabel}
        </Button>
      </fieldset>
    </form>
  )
}

export default WorkoutForm