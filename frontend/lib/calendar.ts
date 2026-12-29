export function getCalendarDays(date: Date): Date[] {

    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDay = new Date(year, month, 1);
    const startDay = firstDay.getDay();

    const daysInMonth = new Date(
        year,
        month + 1,
        0
    ).getDate();

    const days: Date[] = [];

    // Previous month's days
    for (let i = startDay - 1; i >= 0; i--) {
        days.push(
            new Date(year, month, -i)
        );
    }

    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
        days.push(
            new Date(year, month, day)
        );
    }

    // Next month's days
    let nextDay = 1;

    while (days.length < 42) {
        days.push(
            new Date(year, month + 1, nextDay)
        );

        nextDay++;
    }

    return days;
}