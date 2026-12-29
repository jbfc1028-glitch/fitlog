export const bodyParts = [
  '가슴',
  '등',
  '하체',
  '어깨',
  '이두',
  '삼두',
  '복근',
  '기타'
]

export const workoutTemplates = {
  가슴: [
    '벤치프레스',
    '인클라인 벤치프레스',
    '플라이',
    '딥스'
  ],

  등: [
    '풀업',
    '랫풀다운',
    '바벨로우',
    '시티드로우',
    '원암 덤벨로우'
  ],

  하체: [
    '스쿼트',
    '데드리프트',
    '레그프레스',
    '레그익스텐션',
    '레그컬',
    '카프레이즈'
  ],

  어깨: [
    '오버헤드프레스',
    '덤벨 숄더프레스',
    '사이드 레터럴 레이즈',
    '리어델트 플라이'
  ],

  이두: [
    '바벨컬',
    '덤벨컬',
    '해머컬',
    '프리처컬'
  ],

  삼두: [
    '케이블 푸시다운',
    '라잉 트라이셉스 익스텐션',
    '오버헤드 익스텐션'
  ],

  복근: [
    '크런치',
    '레그레이즈',
    '케이블 크런치'
  ],

  기타: []
}

export function createWorkoutTemplate(bodyPart) {
  const exercises = workoutTemplates[bodyPart] || []

  return exercises.map((exercise) => ({
    id: crypto.randomUUID(),
    bodyPart,
    exercise,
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
}