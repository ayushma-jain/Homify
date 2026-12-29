"use client";

const days = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];

export default function CalendarWeekDays() {
  return (
    <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
      {days.map((day) => (
        <div
          key={day}
          className="border-r border-gray-200 px-1 py-3 text-center text-[11px] font-semibold uppercase tracking-wide text-gray-500 sm:px-3 sm:text-xs"
        >
          <span className="sm:hidden">
            {day.charAt(0)}
          </span>

          <span className="hidden sm:inline">
            {day}
          </span>
        </div>
      ))}
    </div>
  );
}