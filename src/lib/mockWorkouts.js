export const mockWorkouts = [
  {
    id: 1,
    date: '2026-12-28',
    bodyPart: '가슴',
    exercise: '벤치프레스',
    memo: '오늘 운동 완료',
    setGroups: [
      { id: 1, weight: 80, reps: 3, sets: 3 },
      { id: 2, weight: 70, reps: 5, sets: 2 }
    ]
  },
  {
    id: 2,
    date: '2026-12-27',
    bodyPart: '등',
    exercise: '데드리프트',
    memo: '허리 자세에 집중',
    setGroups: [
      { id: 1, weight: 100, reps: 5, sets: 3 },
      { id: 2, weight: 80, reps: 8, sets: 2 }
    ]
  },
  {
    id: 3,
    date: '2026-12-26',
    bodyPart: '하체',
    exercise: '스쿼트',
    memo: '하체 운동 완료',
    setGroups: [
      { id: 1, weight: 90, reps: 8, sets: 4 },
      { id: 2, weight: 70, reps: 10, sets: 2 }
    ]
  }
]