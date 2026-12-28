import { useState } from 'react'
import Input from './Input'
import Select from './Select'
import Button from './Button'

const bodyParts = [
  '가슴', '등', '하체', '어깨', '팔', '복근', '기타'
]

function WorkoutForm({ initialValues = {}, onSubmit, submitLabel = '저장하기' }) {
  const [form, setForm] = useState({
    date: '',
    bodyPart: '',
    exercise: '',
    weight: '',
    reps: '',
    sets: '',
    memo: '',
    ...initialValues
  })

  function handleChange(e) {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(form)
  }

  const volume = Number(form.weight) * Number(form.reps) * Number(form.sets)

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

      <Input
        label="운동 무게 (kg)"
        name="weight"
        type="number"
        value={form.weight}
        onChange={handleChange}
        placeholder="예: 60"
        required
      />

      <Input
        label="반복 횟수"
        name="reps"
        type="number"
        value={form.reps}
        onChange={handleChange}
        placeholder="예: 10"
        required
      />

      <Input
        label="세트 수"
        name="sets"
        type="number"
        value={form.sets}
        onChange={handleChange}
        placeholder="예: 4"
        required
      />

      <Input
        label="운동 메모"
        name="memo"
        value={form.memo}
        onChange={handleChange}
        placeholder="오늘의 운동 소감"
      />

      <div className="volume-preview">
        <h3>총 운동 볼륨</h3>
        <strong>{volume.toLocaleString()} kg</strong>
      </div>

      <Button type="submit">{submitLabel}</Button>
    </form>
  )
}

export default WorkoutForm