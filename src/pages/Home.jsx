import { Link } from 'react-router-dom'
import useWorkouts from '../hooks/useWorkouts'
import useAuth from '../hooks/useAuth'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import {
  calculateMonthlySummary,
  groupWorkoutsByDate,
  calculateDailySummary
} from '../lib/workoutUtils'
import { formatDate } from '../lib/calendarUtils'
import DailyWorkoutCard from '../components/DailyWorkoutCard'
import EmptyState from '../components/EmptyState'

function Home() {
  const { user } = useAuth()
  if (!user) {
    return <GuestHome />
  }

  return <HomeDashboard key={user.id} />
}

function GuestHome() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <span className="home-hero-label">
          MY FITNESS JOURNEY
        </span>

        <h1>FitLog</h1>

        <h2>오늘도 어제보다 강해지는 하루.</h2>

        <p>
          나만의 운동을 기록하고 성장하는 과정을 확인하세요.
        </p>

        <Link
          to="/login"
          className="home-start-button"
        >
          지금 시작하기 →
        </Link>
      </section>

      <section className="home-guest-section">
        <h2>나만의 운동 여정을 시작하세요!</h2>

        <p>
          로그인하면 FitLog의 모든 기능을 이용할 수 있습니다.
        </p>

        <Link
          to="/login"
          className="home-today-button"
        >
          로그인 / 회원가입 →
        </Link>
      </section>

      <section className="home-quick-links">
        <div className="home-link-card">
          <h3>맞춤 운동 루틴</h3>
          <p>나만의 운동 루틴을 만들고 세트별로 기록하세요.</p>
        </div>

        <div className="home-link-card">
          <h3>운동 달력</h3>
          <p>운동한 날짜와 월별 출석률을 확인하세요.</p>
        </div>

        <div className="home-link-card">
          <h3>운동 성장 분석</h3>
          <p>중량 변화와 운동 볼륨을 그래프로 확인하세요.</p>
        </div>
      </section>
    </div>
  )
}

function HomeDashboard() {
  const { workouts, loading, error, refetch } = useWorkouts()

  const today = new Date()

  const monthlySummary = calculateMonthlySummary(
    workouts,
    today.getFullYear(),
    today.getMonth()
  )

  const weekdays = ['일', '월', '화', '수', '목', '금', '토']

  const workoutDates = new Set(
    workouts.map(workout => workout.date)
  )

  const recentDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today)

    date.setDate(today.getDate() - (6 - index))

    const dateKey = formatDate(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    )

    return {
      date: dateKey,
      day: date.getDate(),
      weekday: weekdays[date.getDay()],
      hasWorkout: workoutDates.has(dateKey),
      isToday: index === 6
    }
  })

  const recentWorkoutDays = recentDays.filter(
    day => day.hasWorkout
  ).length

  const groupedWorkouts = groupWorkoutsByDate(workouts)

  const latestWorkout = groupedWorkouts[0]

  const todayKey = formatDate(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  )

  const todayWorkouts = workouts.filter(
    workout => workout.date === todayKey
  )

  const todaySummary = calculateDailySummary(todayWorkouts)

  const hasTodayWorkout = todayWorkouts.length > 0

  return (
    <div className="home-page">
      <section className="home-hero">
        <span className="home-hero-label">
          MY FITNESS JOURNEY
        </span>

        <h1>FitLog</h1>

        <h2>오늘도 어제보다 강해지는 하루.</h2>

        <p>
          나만의 운동을 기록하고 성장하는 과정을 확인하세요.
        </p>

        <Link
          to="/routine"
          className="home-start-button"
        >
          오늘의 운동 시작 →
        </Link>
      </section>

      <section className="home-today-section">
        <div className="home-section-header">
          <h2>오늘의 운동</h2>

          {!loading && !error && (
            <span
              className={`home-today-badge ${hasTodayWorkout ? 'completed' : ''}`}
            >
              {hasTodayWorkout ? '기록 완료' : '운동 전'}
            </span>
          )}
        </div>

        {loading ? (
          <Loading message="오늘의 운동을 불러오는 중입니다." />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={refetch}
          />
        ) : hasTodayWorkout ? (
          <div className="home-today-completed">
            <h3>오늘도 수고했어요!</h3>

            <p>
              운동 부위: {todaySummary.bodyParts.join(' + ')}
            </p>

            <div className="home-today-grid">
              <div className="home-stat-card">
                <span>운동 종목</span>
                <strong>
                  {todaySummary.totalExercises}종목
                </strong>
              </div>

              <div className="home-stat-card">
                <span>총 세트</span>
                <strong>
                  {todaySummary.totalSets}세트
                </strong>
              </div>

              <div className="home-stat-card">
                <span>총 운동 볼륨</span>
                <strong>
                  {todaySummary.totalVolume.toLocaleString()}kg
                </strong>
              </div>
            </div>

            <Link
              to="/routine"
              className="home-today-button"
            >
              추가 운동 시작 →
            </Link>
          </div>
        ) : (
          <div className="home-today-empty">
            <h3>오늘은 아직 운동 기록이 없어요.</h3>

            <p>오늘도 힘차게 시작해 보세요!</p>

            <Link
              to="/routine"
              className="home-today-button"
            >
              운동 시작 →
            </Link>
          </div>
        )}
      </section>

      <section className="home-monthly-section">
        <div className="home-section-header">
          <h2>이번 달 운동 현황</h2>
          <span>
            {today.getFullYear()}년 {today.getMonth() + 1}월
          </span>
        </div>

        {loading ? (
          <Loading message="운동 현황을 불러오는 중입니다." />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={refetch}
          />
        ) : (
          <div className="home-stats-grid">
            <div className="home-stat-card">
              <span>운동 일수</span>
              <strong>{monthlySummary.totalDays}일</strong>
            </div>

            <div className="home-stat-card">
              <span>총 세트</span>
              <strong>
                {monthlySummary.totalSets.toLocaleString()}세트
              </strong>
            </div>

            <div className="home-stat-card">
              <span>누적 운동 볼륨</span>
              <strong>
                {monthlySummary.totalVolume.toLocaleString()}kg
              </strong>
            </div>

            <div className="home-stat-card">
              <span>운동 출석률</span>
              <strong>
                {monthlySummary.attendanceRate}%
              </strong>
            </div>
          </div>
        )}
      </section>

      <section className="home-weekly-section">
        <div className="home-section-header">
          <h2>최근 7일 운동 현황</h2>

          {!loading && !error && (
            <span>{recentWorkoutDays} / 7일</span>
          )}
        </div>

        {loading ? (
          <Loading message="최근 운동 현황을 불러오는 중입니다." />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={refetch}
          />
        ) : (
          <>
            <div className="home-week-grid">
              {recentDays.map(day => (
                <div
                  key={day.date}
                  className={`home-week-day ${day.hasWorkout ? 'has-workout' : ''} ${day.isToday ? 'is-today' : ''}`}
                  title={`${day.date} ${day.hasWorkout ? '운동 완료' : '운동 기록 없음'}`}
                >
                  <span>{day.weekday}</span>

                  <strong>{day.day}</strong>

                  <span>
                    {day.hasWorkout ? '✓' : '–'}
                  </span>
                </div>
              ))}
            </div>

            <div className="home-week-legend">
              <span>✓ 운동 완료</span>
              <span>– 운동 기록 없음</span>
            </div>

            <p className="home-week-message">
              최근 7일 동안 {recentWorkoutDays}일 운동했어요!
            </p>
          </>
        )}
      </section>

      <section className="home-recent-section">
        <div className="home-section-header">
          <h2>최근 운동 기록</h2>

          <Link
            to="/workouts"
            className="home-view-all"
          >
            전체 보기 →
          </Link>
        </div>

        {loading ? (
          <Loading message="최근 운동 기록을 불러오는 중입니다." />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={refetch}
          />
        ) : !latestWorkout ? (
          <EmptyState message="아직 등록된 운동 기록이 없습니다." />
        ) : (
          <DailyWorkoutCard
            date={latestWorkout.date}
            workouts={latestWorkout.workouts}
          />
        )}
      </section>

      <section className="home-quick-links">
        <Link
          to="/workouts"
          className="home-link-card"
        >
          <h3>운동 기록</h3>
          <p>지난 운동 기록을 확인하세요.</p>
          <span>기록 보기 →</span>
        </Link>

        <Link
          to="/stats"
          className="home-link-card"
        >
          <h3>운동 통계</h3>
          <p>나의 운동 성장 과정을 확인하세요.</p>
          <span>통계 보기 →</span>
        </Link>

        <Link
          to="/workouts/new"
          className="home-link-card"
        >
          <h3>운동 기록 추가</h3>
          <p>새로운 운동 기록을 등록하세요.</p>
          <span>기록 추가 →</span>
        </Link>
      </section>
    </div>
  )
}

export default Home