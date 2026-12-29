"use client";

import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  IndianRupee,
  RefreshCcw,
  TrendingDown,
  TrendingUp,
  Wallet,
  XCircle,
} from "lucide-react";

const monthlyData = [
  { month: "May", income: 72000, expenses: 43800 },
  { month: "Jun", income: 78000, expenses: 47200 },
  { month: "Jul", income: 82000, expenses: 50100 },
  { month: "Aug", income: 85000, expenses: 48900 },
  { month: "Sep", income: 85000, expenses: 52340 },
  { month: "Oct", income: 97000, expenses: 26250 },
];

const expenseCategories = [
  {
    name: "Groceries",
    amount: 8450,
    percentage: 32,
  },
  {
    name: "Bills",
    amount: 5200,
    percentage: 20,
  },
  {
    name: "Household",
    amount: 4800,
    percentage: 18,
  },
  {
    name: "Transport",
    amount: 3200,
    percentage: 12,
  },
  {
    name: "Shopping",
    amount: 2800,
    percentage: 11,
  },
  {
    name: "Others",
    amount: 1800,
    percentage: 7,
  },
];

const recurringStats = [
  {
    name: "Milk",
    scheduled: 31,
    completed: 30,
    missed: 1,
    expected: 3720,
    actual: 3600,
  },
  {
    name: "Newspaper",
    scheduled: 31,
    completed: 31,
    missed: 0,
    expected: 155,
    actual: 155,
  },
  {
    name: "Maid",
    scheduled: 26,
    completed: 24,
    missed: 2,
    expected: 3000,
    actual: 2769,
  },
  {
    name: "Internet",
    scheduled: 1,
    completed: 1,
    missed: 0,
    expected: 799,
    actual: 799,
  },
];

const householdCosts = [
  {
    name: "Groceries",
    amount: 8450,
    percentage: 45,
  },
  {
    name: "Services",
    amount: 7500,
    percentage: 40,
  },
  {
    name: "Bills",
    amount: 6850,
    percentage: 36,
  },
  {
    name: "Subscriptions",
    amount: 2150,
    percentage: 15,
  },
];

export default function ReportsPage() {
  const totalIncome = 97000;
  const totalExpenses = 26250;
  const savings = totalIncome - totalExpenses;
  const savingsRate = Math.round((savings / totalIncome) * 100);

  const totalExpected = recurringStats.reduce(
    (sum, item) => sum + item.expected,
    0,
  );

  const totalActual = recurringStats.reduce(
    (sum, item) => sum + item.actual,
    0,
  );

  const recurringSavings = totalExpected - totalActual;

  const totalScheduled = recurringStats.reduce(
    (sum, item) => sum + item.scheduled,
    0,
  );

  const totalCompleted = recurringStats.reduce(
    (sum, item) => sum + item.completed,
    0,
  );

  const totalMissed = recurringStats.reduce(
    (sum, item) => sum + item.missed,
    0,
  );

  const completionRate = Math.round(
    (totalCompleted / totalScheduled) * 100,
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600">
                <BarChart3 className="h-4 w-4" />
                Reports & Insights
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Reports
              </h1>

              <p className="mt-1 max-w-2xl text-sm text-slate-500 sm:text-base">
                Understand where your money goes and how your household is
                doing.
              </p>
            </div>

            {/* Period selector */}
            <button
              type="button"
              className="inline-flex w-fit items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <CalendarDays className="h-4 w-4 text-indigo-500" />
              October 2026
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>
          </div>
        </div>
      </section>

      <main className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {/* Top financial summary */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <ReportCard
              title="Income"
              value={`₹${totalIncome.toLocaleString("en-IN")}`}
              description="This month"
              icon={ArrowDownLeft}
              iconClass="bg-emerald-50 text-emerald-600"
            />

            <ReportCard
              title="Expenses"
              value={`₹${totalExpenses.toLocaleString("en-IN")}`}
              description="This month"
              icon={ArrowUpRight}
              iconClass="bg-rose-50 text-rose-600"
            />

            <ReportCard
              title="Savings"
              value={`₹${savings.toLocaleString("en-IN")}`}
              description={`${savingsRate}% of income`}
              icon={Wallet}
              iconClass="bg-indigo-50 text-indigo-600"
            />

            <ReportCard
              title="Recurring Savings"
              value={`₹${recurringSavings.toLocaleString("en-IN")}`}
              description="Expected vs actual"
              icon={TrendingDown}
              iconClass="bg-blue-50 text-blue-600"
            />
          </section>

          {/* Financial overview */}
          <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Income vs Expenses
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Monthly financial overview.
                  </p>
                </div>

                <TrendingUp className="h-5 w-5 text-indigo-500" />
              </div>

              <div className="mt-8">
                <div className="flex h-64 items-end gap-3 sm:gap-6">
                  {monthlyData.map((item) => {
                    const maxValue = 100000;

                    return (
                      <div
                        key={item.month}
                        className="flex flex-1 flex-col items-center gap-2"
                      >
                        <div className="flex h-52 w-full items-end justify-center gap-1 sm:gap-2">
                          <div
                            className="w-3 rounded-t-md bg-indigo-500 sm:w-6"
                            style={{
                              height: `${(item.income / maxValue) * 100}%`,
                            }}
                          />

                          <div
                            className="w-3 rounded-t-md bg-rose-400 sm:w-6"
                            style={{
                              height: `${(item.expenses / maxValue) * 100}%`,
                            }}
                          />
                        </div>

                        <span className="text-xs font-medium text-slate-400">
                          {item.month}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-center justify-center gap-6 border-t border-slate-100 pt-4">
                  <Legend
                    label="Income"
                    className="bg-indigo-500"
                  />

                  <Legend
                    label="Expenses"
                    className="bg-rose-400"
                  />
                </div>
              </div>
            </div>

            {/* Savings */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Savings
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    This month's progress.
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-[18px] border-emerald-100">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-slate-900">
                      {savingsRate}%
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      savings rate
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    Income
                  </span>

                  <span className="text-sm font-bold text-slate-900">
                    ₹{totalIncome.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    Expenses
                  </span>

                  <span className="text-sm font-bold text-slate-900">
                    ₹{totalExpenses.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-700">
                      Saved
                    </span>

                    <span className="text-base font-bold text-emerald-600">
                      ₹{savings.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Expense categories */}
          <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Spending by Category
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Where your money went this month.
                  </p>
                </div>

                <IndianRupee className="h-5 w-5 text-indigo-500" />
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                {expenseCategories.map((category) => (
                  <CategoryRow
                    key={category.name}
                    category={category}
                  />
                ))}
              </div>
            </div>

            {/* Household cost */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Household Costs
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Your major home-management areas.
                  </p>
                </div>

                <Link
                  href=" /household"
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  View Household
                </Link>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                {householdCosts.map((item) => (
                  <div key={item.name}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700">
                        {item.name}
                      </span>

                      <span className="text-sm font-bold text-slate-900">
                        ₹{item.amount.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-indigo-500"
                        style={{
                          width: `${Math.min(item.percentage * 2, 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-100 px-5 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-600">
                    Total household cost
                  </span>

                  <span className="text-lg font-bold text-slate-900">
                    ₹25,950
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Recurring report */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-slate-900">
                    Recurring Activity Report
                  </h2>

                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-indigo-600">
                    October
                  </span>
                </div>

                <p className="mt-1 text-sm text-slate-500">
                  Expected activities compared with what actually happened.
                </p>
              </div>

              <Link
                href=" /recurring"
                className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                View Recurring
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Recurring summary */}
            <div className="grid grid-cols-2 border-b border-slate-100 sm:grid-cols-4">
              <RecurringSummary
                label="Scheduled"
                value={totalScheduled.toString()}
                icon={RefreshCcw}
              />

              <RecurringSummary
                label="Completed"
                value={totalCompleted.toString()}
                icon={CheckCircle2}
                valueClass="text-emerald-600"
              />

              <RecurringSummary
                label="Missed"
                value={totalMissed.toString()}
                icon={XCircle}
                valueClass="text-rose-600"
              />

              <RecurringSummary
                label="Completion"
                value={`${completionRate}%`}
                icon={TrendingUp}
                valueClass="text-indigo-600"
              />
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Item
                    </th>

                    <th className="px-5 py-3 text-center text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Scheduled
                    </th>

                    <th className="px-5 py-3 text-center text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Completed
                    </th>

                    <th className="px-5 py-3 text-center text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Missed
                    </th>

                    <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Expected
                    </th>

                    <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Actual
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {recurringStats.map((item) => (
                    <tr
                      key={item.name}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4">
                        <span className="text-sm font-semibold text-slate-900">
                          {item.name}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center text-sm text-slate-600">
                        {item.scheduled}
                      </td>

                      <td className="px-5 py-4 text-center text-sm font-semibold text-emerald-600">
                        {item.completed}
                      </td>

                      <td className="px-5 py-4 text-center text-sm font-semibold text-rose-600">
                        {item.missed}
                      </td>

                      <td className="px-5 py-4 text-right text-sm font-medium text-slate-700">
                        ₹{item.expected.toLocaleString("en-IN")}
                      </td>

                      <td className="px-5 py-4 text-right text-sm font-bold text-slate-900">
                        ₹{item.actual.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Recurring totals */}
            <div className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <CircleAlert className="h-4 w-4 text-amber-500" />

                <span>
                  {totalMissed} recurring activities were missed this month.
                </span>
              </div>

              <div className="flex items-center gap-5">
                <div>
                  <p className="text-xs text-slate-400">Expected</p>
                  <p className="font-bold text-slate-700">
                    ₹{totalExpected.toLocaleString("en-IN")}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Actual</p>
                  <p className="font-bold text-slate-900">
                    ₹{totalActual.toLocaleString("en-IN")}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Saved</p>
                  <p className="font-bold text-emerald-600">
                    ₹{recurringSavings.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Insight */}
          <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 p-6 text-white shadow-lg sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="mb-3 flex items-center gap-2 text-indigo-200">
                  <BarChart3 className="h-5 w-5" />

                  <span className="text-sm font-semibold">
                    Monthly Insight
                  </span>
                </div>

                <h2 className="text-xl font-bold sm:text-2xl">
                  You saved ₹{savings.toLocaleString("en-IN")} this month.
                </h2>

                <p className="mt-3 text-sm leading-6 text-indigo-100">
                  Your current savings rate is {savingsRate}%. Your recurring
                  activities are {completionRate}% completed, with ₹
                  {recurringSavings.toLocaleString("en-IN")} saved compared
                  with their expected cost.
                </p>
              </div>

              <Link
                href=" /money"
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
              >
                Manage Money
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

/* =========================================================
   Report Card
========================================================= */

function ReportCard({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconClass}`}
      >
        <Icon className="h-5 w-5" />
      </div>

      <p className="mt-5 text-sm font-medium text-slate-500">{title}</p>

      <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}

/* =========================================================
   Legend
========================================================= */

function Legend({
  label,
  className,
}: {
  label: string;
  className: string;
}) {
  return (
    <div className="flex items-center gap-2 text-sm text-slate-600">
      <span className={`h-2.5 w-2.5 rounded-full ${className}`} />
      {label}
    </div>
  );
}

/* =========================================================
   Category Row
========================================================= */

function CategoryRow({
  category,
}: {
  category: (typeof expenseCategories)[number];
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-700">
          {category.name}
        </span>

        <span className="text-sm font-bold text-slate-900">
          ₹{category.amount.toLocaleString("en-IN")}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-500"
            style={{
              width: `${category.percentage * 3}%`,
            }}
          />
        </div>

        <span className="w-8 text-right text-xs font-medium text-slate-400">
          {category.percentage}%
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   Recurring Summary
========================================================= */

function RecurringSummary({
  label,
  value,
  icon: Icon,
  valueClass = "text-slate-900",
}: {
  label: string;
  value: string;
  icon: React.ElementType;
  valueClass?: string;
}) {
  return (
    <div className="border-r border-slate-100 p-4 last:border-r-0 sm:p-5">
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>

      <p className={`mt-2 text-xl font-bold ${valueClass}`}>
        {value}
      </p>
    </div>
  );
}