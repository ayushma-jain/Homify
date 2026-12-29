"use client";

import { useMemo, useState } from "react";
import CalendarHeader from "./CalendarHeader";
import CalendarWeekDays from "./CalendarWeekDays";
import CalendarDay from "./CalendarDay";
import { getCalendarDays } from "@/lib/calendar";
import { CalendarItem, CalendarItemType } from "@/types/calendar/calendar.types";


const getDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export default function Calendar() {
  const today = new Date();

  const [currentDate, setCurrentDate] = useState(today);

  const [selectedDate, setSelectedDate] = useState(
    getDateKey(today)
  );

  const [items, setItems] = useState<CalendarItem[]>([]);

  const [showForm, setShowForm] = useState(false);

  const [formType, setFormType] =
    useState<CalendarItemType>("task");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: getDateKey(today),
    time: "",
    amount: "",
    category: "",
  });

  const days = getCalendarDays(currentDate);

  // --------------------------------------------------
  // Navigation
  // --------------------------------------------------

  const handlePrevious = () => {
    const date = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() - 1,
      1
    );

    setCurrentDate(date);

    setSelectedDate(getDateKey(date));
  };

  const handleNext = () => {
    const date = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      1
    );

    setCurrentDate(date);

    setSelectedDate(getDateKey(date));
  };

  const handleToday = () => {
    const today = new Date();

    setCurrentDate(
      new Date(
        today.getFullYear(),
        today.getMonth(),
        1
      )
    );

    setSelectedDate(getDateKey(today));
  };

  // --------------------------------------------------
  // Date click
  // --------------------------------------------------

  const handleDateClick = (date: Date) => {
    setSelectedDate(getDateKey(date));

    // If clicking previous/next month's date,
    // automatically move calendar to that month.
    if (
      date.getMonth() !== currentDate.getMonth() ||
      date.getFullYear() !== currentDate.getFullYear()
    ) {
      setCurrentDate(
        new Date(
          date.getFullYear(),
          date.getMonth(),
          1
        )
      );
    }

    setFormData((prev) => ({
      ...prev,
      date: getDateKey(date),
    }));
  };

  // --------------------------------------------------
  // Selected day items
  // --------------------------------------------------

  const selectedItems = useMemo(() => {
    return items.filter(
      (item) => item.date === selectedDate
    );
  }, [items, selectedDate]);

  // --------------------------------------------------
  // Open form
  // --------------------------------------------------

  const openForm = (type: CalendarItemType) => {
    setFormType(type);

    setFormData({
      title: "",
      description: "",
      date: selectedDate,
      time: "",
      amount: "",
      category: "",
    });

    setShowForm(true);
  };

  // --------------------------------------------------
  // Submit form
  // --------------------------------------------------

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      return;
    }

    const newItem: CalendarItem = {
      id: crypto.randomUUID(),
      type: formType,
      title: formData.title.trim(),
      date: formData.date,
      description:
        formData.description.trim() || undefined,
      time: formData.time || undefined,
      category: formData.category || undefined,
      amount:
        formType === "expense" && formData.amount
          ? Number(formData.amount)
          : undefined,
    };

    setItems((prev) => [...prev, newItem]);

    setSelectedDate(formData.date);

    const selected = new Date(
      `${formData.date}T00:00:00`
    );

    setCurrentDate(
      new Date(
        selected.getFullYear(),
        selected.getMonth(),
        1
      )
    );

    setShowForm(false);
  };

  // --------------------------------------------------
  // Delete
  // --------------------------------------------------

  const deleteItem = (id: string) => {
    setItems((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // --------------------------------------------------
  // Render
  // --------------------------------------------------

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

      {/* ------------------------------------------- */}
      {/* Page Header */}
      {/* ------------------------------------------- */}

      <div className="border-b border-gray-200 px-4 py-4 sm:px-6">
        <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
          Calendar
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your tasks, events and expenses
        </p>
      </div>

      {/* ------------------------------------------- */}
      {/* 75% Calendar + 25% Sidebar */}
      {/* ------------------------------------------- */}

      <div className="grid grid-cols-1 lg:grid-cols-[3fr_1fr]">

        {/* ========================================= */}
        {/* LEFT - CALENDAR */}
        {/* ========================================= */}

        <div className="min-w-0">

          <CalendarHeader
            currentDate={currentDate}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onToday={handleToday}
          />

          <CalendarWeekDays />

          <div className="grid grid-cols-7">
            {days.map((date) => {
              const dateKey = getDateKey(date);

              const dayItems = items.filter(
                (item) => item.date === dateKey
              );

              return (
                <CalendarDay
                  key={dateKey}
                  date={date}
                  isCurrentMonth={
                    date.getMonth() ===
                    currentDate.getMonth()
                  }
                  isToday={
                    date.toDateString() ===
                    new Date().toDateString()
                  }
                  isSelected={
                    dateKey === selectedDate
                  }
                  items={dayItems}
                  onClick={handleDateClick}
                />
              );
            })}
          </div>

        </div>

        {/* ========================================= */}
        {/* RIGHT - EVENTS SIDEBAR */}
        {/* ========================================= */}

        <aside className="border-t border-gray-200 bg-gray-50 lg:border-l lg:border-t-0">

          <div className="sticky top-0">

            {/* Sidebar Header */}
            <div className="border-b border-gray-200 bg-white p-4">

              <h2 className="text-lg font-semibold text-gray-900">
                Events & Tasks
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {new Date(
                  `${selectedDate}T00:00:00`
                ).toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "short",
                })}
              </p>

            </div>

            {/* Add Buttons */}
            <div className="border-b border-gray-200 bg-white p-4">

              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Add New
              </p>

              <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">

                <button
                  type="button"
                  onClick={() => openForm("task")}
                  className="rounded-lg bg-blue-600 px-3 py-2.5 text-xs font-medium text-white transition hover:bg-blue-700"
                >
                  ✓ Task
                </button>

                <button
                  type="button"
                  onClick={() => openForm("event")}
                  className="rounded-lg bg-purple-600 px-3 py-2.5 text-xs font-medium text-white transition hover:bg-purple-700"
                >
                  ● Event
                </button>

                <button
                  type="button"
                  onClick={() => openForm("expense")}
                  className="rounded-lg bg-emerald-600 px-3 py-2.5 text-xs font-medium text-white transition hover:bg-emerald-700"
                >
                  ₹ Expense
                </button>

              </div>

            </div>

            {/* Selected Date Items */}
            <div className="p-4">

              {selectedItems.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-300 bg-white p-5 text-center">

                  <div className="mb-2 text-2xl">
                    📅
                  </div>

                  <p className="text-sm font-medium text-gray-700">
                    Nothing planned
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Add a task, event or expense.
                  </p>

                </div>
              ) : (
                <div className="space-y-3">

                  {selectedItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm"
                    >

                      <div className="flex items-start justify-between gap-2">

                        <div className="min-w-0 flex-1">

                          {/* Type */}
                          <div className="mb-1 flex items-center gap-2">

                            <span
                              className={`h-2.5 w-2.5 rounded-full ${
                                item.type === "task"
                                  ? "bg-blue-500"
                                  : item.type === "event"
                                  ? "bg-purple-500"
                                  : "bg-emerald-500"
                              }`}
                            />

                            <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                              {item.type}
                            </span>

                          </div>

                          {/* Title */}
                          <h3 className="truncate text-sm font-semibold text-gray-900">
                            {item.title}
                          </h3>

                          {/* Time */}
                          {item.time && (
                            <p className="mt-1 text-xs text-gray-500">
                              🕐 {item.time}
                            </p>
                          )}

                          {/* Description */}
                          {item.description && (
                            <p className="mt-1 line-clamp-2 text-xs text-gray-500">
                              {item.description}
                            </p>
                          )}

                          {/* Category */}
                          {item.category && (
                            <p className="mt-1 text-xs text-gray-500">
                              🏷️ {item.category}
                            </p>
                          )}

                          {/* Amount */}
                          {item.amount !== undefined && (
                            <p className="mt-2 text-sm font-semibold text-emerald-600">
                              ₹
                              {item.amount.toLocaleString(
                                "en-IN"
                              )}
                            </p>
                          )}

                        </div>

                        {/* Delete */}
                        <button
                          type="button"
                          onClick={() =>
                            deleteItem(item.id)
                          }
                          className="rounded-md p-1 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                          title="Delete"
                        >
                          🗑️
                        </button>

                      </div>

                    </div>
                  ))}

                </div>
              )}

            </div>

          </div>

        </aside>

      </div>

      {/* =========================================== */}
      {/* ADD FORM MODAL */}
      {/* =========================================== */}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-200 p-5">

              <div>
                <h2 className="text-lg font-semibold capitalize text-gray-900">
                  Add {formType}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Add information to your calendar
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                ✕
              </button>

            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4 p-5"
            >

              {/* Title */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Title
                </label>

                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      title: e.target.value,
                    })
                  }
                  placeholder="Enter title"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  required
                />
              </div>

              {/* Date */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Date
                </label>

                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      date: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  required
                />
              </div>

              {/* Time */}
              {(formType === "task" ||
                formType === "event") && (
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Time
                  </label>

                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        time: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  />
                </div>
              )}

              {/* Expense Amount */}
              {formType === "expense" && (
                <>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Amount
                    </label>

                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.amount}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          amount: e.target.value,
                        })
                      }
                      placeholder="₹ 0.00"
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Category
                    </label>

                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          category: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                    >
                      <option value="">
                        Select category
                      </option>

                      <option value="Food">
                        Food
                      </option>

                      <option value="Grocery">
                        Grocery
                      </option>

                      <option value="Shopping">
                        Shopping
                      </option>

                      <option value="Travel">
                        Travel
                      </option>

                      <option value="Bills">
                        Bills
                      </option>

                      <option value="Health">
                        Health
                      </option>

                      <option value="Other">
                        Other
                      </option>
                    </select>
                  </div>
                </>
              )}

              {/* Description */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Description
                </label>

                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                  placeholder="Add some details..."
                  className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-black px-4 py-3 text-sm font-medium capitalize text-white hover:bg-gray-800"
                >
                  Add {formType}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}