"use client";

import { CalendarHeaderProps } from "@/types/calendar/calendar.types";


export default function CalendarHeader({
  currentDate,
  onPrevious,
  onNext,
  onToday,
}: CalendarHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">

      {/* Navigation */}
      <div className="flex items-center gap-2">

        <button
          type="button"
          onClick={onPrevious}
          aria-label="Previous month"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 bg-white text-lg text-gray-700 transition hover:bg-gray-100"
        >
          ←
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next month"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 bg-white text-lg text-gray-700 transition hover:bg-gray-100"
        >
          →
        </button>

        <button
          type="button"
          onClick={onToday}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
        >
          Today
        </button>

      </div>

      {/* Month */}
      <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
        {currentDate.toLocaleString("default", {
          month: "long",
          year: "numeric",
        })}
      </h2>

    </div>
  );
}