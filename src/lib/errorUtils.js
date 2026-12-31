
export function getErrorMessage(error) {
  const message = (
    typeof error === 'string'
      ? error
      : error?.message || ''
  ).toLowerCase()

  if (
    message.includes('failed to fetch') ||
    message.includes('network error') ||
    message.includes('networkerror')
  ) {
    return '인터넷 연결을 확인한 후 다시 시도해 주세요.'
  }

  if (message.includes('invalid login credentials')) {
    return '이메일 또는 비밀번호가 올바르지 않습니다.'
  }

  if (message.includes('email not confirmed')) {
    return '이메일 인증을 먼저 완료해 주세요.'
  }

  if (message.includes('permission denied')) {
    return '해당 기능에 접근할 권한이 없습니다.'
  }

  if (message.includes('row-level security')) {
    return '해당 데이터에 접근할 권한이 없습니다.'
  }

  if (message.includes('timeout')) {
    return '요청 시간이 초과되었습니다. 다시 시도해 주세요.'
  }

  return '오류가 발생했습니다. 잠시 후 다시 시도해 주세요.'
}
