import { supabase } from './supabase'

// 데이터베이스 데이터를 React 형식으로 변환
function toWorkout(data) {
  return {
    id: data.id,
    date: data.date,
    bodyPart: data.body_part,
    exercise: data.exercise,
    setGroups: data.set_groups,
    memo: data.memo,
    createdAt: data.created_at
  }
}

// React 데이터를 데이터베이스 형식으로 변환
function toDatabase(form) {
  return {
    date: form.date,
    body_part: form.bodyPart,
    exercise: form.exercise.trim(),
    set_groups: form.setGroups.map((group) => ({
      id: group.id,
      weight: Number(group.weight),
      reps: Number(group.reps),
      sets: Number(group.sets)
    })),
    memo: form.memo.trim()
  }
}

// 전체 운동 기록 조회
export async function getWorkouts() {
  const { data, error } = await supabase
    .from('workouts')
    .select('*')
    .order('date', { ascending: false })
    .order('created_at', { ascending: false })

  if (error) throw error

  return data.map(toWorkout)
}

export async function getPreviousWorkouts(date) {
  const { data, error } = await supabase
    .from('workouts')
    .select('*')
    .lt('date', date)
    .order('date', { ascending: false })
    .order('created_at', { ascending: false })

  if (error) throw error

  return data.map(toWorkout)
}

// 특정 운동 기록 조회
export async function getWorkout(id) {
  const { data, error } = await supabase
    .from('workouts')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) throw error

  return data ? toWorkout(data) : null
}

// 운동 기록 추가
export async function createWorkout(form) {
  const { data, error } = await supabase
    .from('workouts')
    .insert(toDatabase(form))
    .select()
    .single()

  if (error) throw error

  return toWorkout(data)
}

// 운동 기록 수정
export async function updateWorkout(id, form) {
  const { data, error } = await supabase
    .from('workouts')
    .update(toDatabase(form))
    .eq('id', id)
    .select()
    .single()

  if (error) throw error

  return toWorkout(data)
}

// 운동 기록 삭제
export async function deleteWorkout(id) {
  const { error } = await supabase
    .from('workouts')
    .delete()
    .eq('id', id)
    .select('id')
    .single()

  if (error) throw error
}

export async function createWorkouts(forms) {
  const { data, error } = await supabase
    .from('workouts')
    .insert(forms.map(toDatabase))
    .select()

  if (error) throw error

  return data.map(toWorkout)
}