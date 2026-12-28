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
  submitLabel = '저장하기'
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

  function handleChange(e) {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value
    }))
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
      if (prev.setGroups.length === 1) {
        return prev
      }

      return {
        ...prev,
        setGroups: prev.setGroups.filter(
          (group) => group.id !== id
        )
      }
    })
  }

  function handleSubmit(e) {
    e.preventDefault()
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
    <form className="workout-form" onSubmit={handleSubmit}>
      <Input
        label="운동 날짜"
        name="date"
        type="date"
        value={form.date}
        onChange={handleChange}
        required
      />

      <Select
        label="운동 부위"
        name="bodyPart"
        value={form.bodyPart}
        onChange={handleChange}
        options={bodyParts}
        required
      />

      <Input
        label="운동 이름"
        name="exercise"
        value={form.exercise}
        onChange={handleChange}
        placeholder="예: 벤치프레스"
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
              handleSetChange(group.id, 'weight', e.target.value)
            }
            placeholder="예: 80"
            required
          />

          <Input
            label="반복 횟수"
            name={`reps-${group.id}`}
            type="number"
            value={group.reps}
            onChange={(e) =>
              handleSetChange(group.id, 'reps', e.target.value)
            }
            placeholder="예: 3"
            required
          />

          <Input
            label="세트 수"
            name={`sets-${group.id}`}
            type="number"
            value={group.sets}
            onChange={(e) =>
              handleSetChange(group.id, 'sets', e.target.value)
            }
            placeholder="예: 3"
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

      <Button type="submit">{submitLabel}</Button>
    </form>
  )
}

export default WorkoutForm