import { CalendarDayProps } from "@/types/calendar/calendar.types";


export default function CalendarDay({
  date,
  isCurrentMonth,
  isToday,
  isSelected,
  items,
  onClick,
}: CalendarDayProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(date)}
      className={`
        group
        relative
        min-h-28
        overflow-hidden
        border-r
        border-b
        border-gray-200
        p-2
        text-left
        transition
        sm:min-h-32
        ${
          isCurrentMonth
            ? "bg-white"
            : "bg-gray-50 text-gray-400"
        }
        ${
          isSelected
            ? "bg-blue-50 ring-2 ring-inset ring-blue-500"
            : "hover:bg-gray-50"
        }
      `}
    >

      {/* Date number */}
      <div className="mb-2 flex items-center justify-between">

        <div
          className={`
            flex
            h-7
            w-7
            items-center
            justify-center
            rounded-full
            text-sm
            font-medium
            ${
              isToday
                ? "bg-blue-600 text-white"
                : isCurrentMonth
                ? "text-gray-800"
                : "text-gray-400"
            }
          `}
        >
          {date.getDate()}
        </div>

        {items.length > 0 && (
          <span className="text-xs text-gray-400">
            {items.length}
          </span>
        )}

      </div>

      {/* Calendar items */}
      <div className="space-y-1">

        {items.slice(0, 3).map((item) => (
          <div
            key={item.id}
            className={`
              truncate
              rounded-md
              px-1.5
              py-1
              text-[10px]
              font-medium
              sm:text-xs
              ${
                item.type === "task"
                  ? "bg-blue-100 text-blue-700"
                  : item.type === "event"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-emerald-100 text-emerald-700"
              }
            `}
          >
            {item.type === "task" && "✓ "}
            {item.type === "event" && "● "}
            {item.type === "expense" && "₹ "}

            {item.title}

            {item.type === "expense" &&
              item.amount !== undefined &&
              ` • ₹${item.amount.toLocaleString("en-IN")}`}
          </div>
        ))}

        {items.length > 3 && (
          <div className="px-1 text-[10px] font-medium text-gray-500 sm:text-xs">
            +{items.length - 3} more
          </div>
        )}

      </div>

      {/* Add indicator on hover */}
      <div className="pointer-events-none absolute bottom-1 right-2 opacity-0 transition group-hover:opacity-100">
        <span className="text-xs text-gray-400">
          +
        </span>
      </div>

    </button>
  );
}