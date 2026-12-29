export function formatDate(year, month, day) {
    return [
        year,
        String(month + 1).padStart(2, '0'),
        String(day).padStart(2, '0')
    ].join('-')
}

export function getCalendarDays(year, month) {
    const firstDay = new Date(year, month, 1).getDay()

    const lastDate = new Date(
        year,
        month + 1,
        0
    ).getDate()

    const totalCells = Math.ceil(
        (firstDay + lastDate) / 7
    ) * 7

    return Array.from({ length: totalCells }, (_, index) => {
        const day = index - firstDay + 1

        if (day < 1 || day > lastDate) {
            return null
        }

        return {
            day,
            date: formatDate(year, month, day)
        }
    })
}