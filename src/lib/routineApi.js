import { supabase } from './supabase'

function toRoutine(data) {
  return {
    id: data.id,
    name: data.name,
    bodyParts: data.body_parts,
    exercises: data.exercises,
    createdAt: data.created_at
  }
}

function toDatabase(form) {
  return {
    name: form.name.trim(),
    body_parts: form.bodyParts,
    exercises: form.exercises.map((item) => ({
      bodyPart: item.bodyPart,
      exercise: item.exercise.trim()
    }))
  }
}

export async function getRoutines() {
  const { data, error } = await supabase
    .from('routines')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error

  return data.map(toRoutine)
}

export async function createRoutine(form) {
  const { data, error } = await supabase
    .from('routines')
    .insert(toDatabase(form))
    .select()
    .single()

  if (error) throw error

  return toRoutine(data)
}

export async function updateRoutine(id, form) {
  const { data, error } = await supabase
    .from('routines')
    .update(toDatabase(form))
    .eq('id', id)
    .select()
    .single()

  if (error) throw error

  return toRoutine(data)
}

export async function deleteRoutine(id) {
  const { error } = await supabase
    .from('routines')
    .delete()
    .eq('id', id)
    .select('id')
    .single()

  if (error) throw error
}