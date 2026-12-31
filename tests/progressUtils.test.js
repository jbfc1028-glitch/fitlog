import test from 'node:test'
import assert from 'node:assert/strict'
import {
    calculateProgressSummary,
    filterProgressByPeriod
} from '../src/lib/progressUtils.js'

test('중량 증가 및 성장률 계산', () => {
    const progress = [
        { maxWeight: 100 },
        { maxWeight: 110 },
        { maxWeight: 120 }
    ]

    const summary = calculateProgressSummary(progress)

    assert.equal(summary.firstWeight, 100)
    assert.equal(summary.latestWeight, 120)
    assert.equal(summary.bestWeight, 120)
    assert.equal(summary.weightChange, 20)
    assert.equal(summary.growthRate, 20)
    assert.equal(summary.totalDays, 3)
})

test('중량 감소 및 성장률 계산', () => {
    const progress = [
        { maxWeight: 100 },
        { maxWeight: 110 },
        { maxWeight: 90 }
    ]

    const summary = calculateProgressSummary(progress)

    assert.equal(summary.bestWeight, 110)
    assert.equal(summary.latestWeight, 90)
    assert.equal(summary.weightChange, -10)
    assert.equal(summary.growthRate, -10)
})

test('첫 중량이 0kg인 경우', () => {
    const progress = [
        { maxWeight: 0 },
        { maxWeight: 20 }
    ]

    const summary = calculateProgressSummary(progress)

    assert.equal(summary.weightChange, 20)
    assert.equal(summary.growthRate, null)
})

test('운동 기록이 없는 경우', () => {
    const summary = calculateProgressSummary([])

    assert.equal(summary.totalDays, 0)
    assert.equal(summary.bestWeight, 0)
})

test('운동 기록이 하루뿐인 경우', () => {
    const summary = calculateProgressSummary([
        { maxWeight: 135 }
    ])

    assert.equal(summary.weightChange, 0)
    assert.equal(summary.growthRate, 0)
    assert.equal(summary.totalDays, 1)
})

test('전체 기간 선택', () => {
    const progress = [
        { date: '2020-01-01' },
        { date: '2026-12-29' }
    ]

    assert.deepEqual(
        filterProgressByPeriod(progress, 'all'),
        progress
    )
})

test('최근 1개월 이전 기록 제외', () => {
    const today = new Date()

    const todayKey = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, '0'),
        String(today.getDate()).padStart(2, '0')
    ].join('-')

    const progress = [
        { date: '2000-01-01' },
        { date: todayKey }
    ]

    assert.deepEqual(
        filterProgressByPeriod(progress, '1'),
        [{ date: todayKey }]
    )
})

test('선택한 기간에 기록이 없는 경우', () => {
    const progress = [
        { date: '2000-01-01' }
    ]

    assert.deepEqual(
        filterProgressByPeriod(progress, '1'),
        []
    )
})

test('월말 날짜 처리', () => {
    const progress = [
        { date: '2026-02-27' },
        { date: '2026-02-28' },
        { date: '2026-03-31' }
    ]

    assert.deepEqual(
        filterProgressByPeriod(
            progress,
            '1',
            new Date(2026, 2, 31)
        ),
        progress.slice(1)
    )
})

test('윤년 2월 29일 처리', () => {
    const progress = [
        { date: '2024-02-28' },
        { date: '2024-02-29' },
        { date: '2024-03-31' }
    ]

    assert.deepEqual(
        filterProgressByPeriod(
            progress,
            '1',
            new Date(2024, 2, 31)
        ),
        progress.slice(1)
    )
})

test('연도가 바뀌는 경우', () => {
    const progress = [
        { date: '2026-12-14' },
        { date: '2026-12-15' },
        { date: '2027-01-15' }
    ]

    assert.deepEqual(
        filterProgressByPeriod(
            progress,
            '1',
            new Date(2027, 0, 15)
        ),
        progress.slice(1)
    )
})

test('최근 3개월 경계 날짜 처리', () => {
    const progress = [
        { date: '2026-09-29' },
        { date: '2026-09-30' },
        { date: '2026-12-31' }
    ]

    assert.deepEqual(
        filterProgressByPeriod(
            progress,
            '3',
            new Date(2026, 11, 31)
        ),
        progress.slice(1)
    )
})

test('최근 6개월 경계 날짜 처리', () => {
    const progress = [
        { date: '2026-06-29' },
        { date: '2026-06-30' },
        { date: '2026-12-31' }
    ]

    assert.deepEqual(
        filterProgressByPeriod(
            progress,
            '6',
            new Date(2026, 11, 31)
        ),
        progress.slice(1)
    )
})

test('미래 날짜 운동 기록 제외', () => {
    const progress = [
        { date: '2026-11-29' },
        { date: '2026-11-30' },
        { date: '2026-12-31' },
        { date: '2027-01-01' }
    ]

    assert.deepEqual(
        filterProgressByPeriod(
            progress,
            '1',
            new Date(2026, 11, 31)
        ),
        [
            { date: '2026-11-30' },
            { date: '2026-12-31' }
        ]
    )
})