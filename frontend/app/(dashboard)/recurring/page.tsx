"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  IndianRupee,
  MoreVertical,
  Plus,
  RefreshCcw,
  Settings2,
  SkipForward,
  Store,
  XCircle,
} from "lucide-react";

const recurringItems = [
  {
    id: 1,
    name: "Milk",
    category: "Groceries",
    type: "Household Item",
    frequency: "Daily",
    quantity: "2 Litres",
    expectedAmount: 120,
    nextDate: "Tomorrow",
    supplier: "Local Dairy",
    status: "active",
    color: "emerald",
    icon: "🥛",
  },
  {
    id: 2,
    name: "Newspaper",
    category: "Household",
    type: "Household Item",
    frequency: "Daily",
    quantity: "1",
    expectedAmount: 5,
    nextDate: "Tomorrow",
    supplier: "Hindustan Times",
    status: "active",
    color: "blue",
    icon: "📰",
  },
  {
    id: 3,
    name: "Maid",
    category: "Household",
    type: "Service",
    frequency: "Monthly",
    quantity: "1 Service",
    expectedAmount: 3000,
    nextDate: "01 Nov 2026",
    supplier: "Sunita",
    status: "active",
    color: "violet",
    icon: "🧹",
  },
  {
    id: 4,
    name: "Internet",
    category: "Bills",
    type: "Bill",
    frequency: "Monthly",
    quantity: "1 Bill",
    expectedAmount: 799,
    nextDate: "05 Nov 2026",
    supplier: "Airtel",
    status: "active",
    color: "orange",
    icon: "🌐",
  },
  {
    id: 5,
    name: "Netflix",
    category: "Subscriptions",
    type: "Subscription",
    frequency: "Monthly",
    quantity: "1 Subscription",
    expectedAmount: 649,
    nextDate: "10 Nov 2026",
    supplier: "Netflix",
    status: "active",
    color: "rose",
    icon: "🎬",
  },
  {
    id: 6,
    name: "Electricity",
    category: "Bills",
    type: "Bill",
    frequency: "Monthly",
    quantity: "1 Bill",
    expectedAmount: 2500,
    nextDate: "12 Nov 2026",
    supplier: "Electricity Board",
    status: "active",
    color: "amber",
    icon: "⚡",
  },
];

const upcomingItems = [
  {
    name: "Milk",
    date: "Tomorrow",
    amount: 120,
    frequency: "Daily",
    icon: "🥛",
  },
  {
    name: "Newspaper",
    date: "Tomorrow",
    amount: 5,
    frequency: "Daily",
    icon: "📰",
  },
  {
    name: "Maid",
    date: "01 Nov",
    amount: 3000,
    frequency: "Monthly",
    icon: "🧹",
  },
  {
    name: "Internet",
    date: "05 Nov",
    amount: 799,
    frequency: "Monthly",
    icon: "🌐",
  },
];

export default function RecurringPage() {
  const activeCount = recurringItems.filter(
    (item) => item.status === "active",
  ).length;

  const monthlyExpected = recurringItems.reduce(
    (total, item) => total + item.expectedAmount,
    0,
  );

  const dailyExpected = recurringItems
    .filter((item) => item.frequency === "Daily")
    .reduce((total, item) => total + item.expectedAmount, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600">
                <RefreshCcw className="h-4 w-4" />
                Recurring Management
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Recurring
              </h1>

              <p className="mt-1 max-w-2xl text-sm text-slate-500 sm:text-base">
                Manage things that happen regularly in your home and keep
                track of what is expected.
              </p>
            </div>

            <Link
              href=" /recurring/add"
              className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              Add Recurring
            </Link>
          </div>
        </div>
      </section>

      {/* Main */}
      <main className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {/* Summary */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <SummaryCard
              title="Active Items"
              value={activeCount.toString()}
              description="Currently managed"
              icon={RefreshCcw}
              iconClass="bg-indigo-50 text-indigo-600"
            />

            <SummaryCard
              title="Expected Monthly"
              value={`₹${monthlyExpected.toLocaleString("en-IN")}`}
              description="Based on recurring rules"
              icon={IndianRupee}
              iconClass="bg-emerald-50 text-emerald-600"
            />

            <SummaryCard
              title="Daily Items"
              value={`₹${dailyExpected.toLocaleString("en-IN")}`}
              description="Expected every day"
              icon={CalendarDays}
              iconClass="bg-blue-50 text-blue-600"
            />

            <SummaryCard
              title="Upcoming"
              value={upcomingItems.length.toString()}
              description="Next scheduled items"
              icon={Clock3}
              iconClass="bg-amber-50 text-amber-600"
            />
          </section>

          {/* How recurring works */}
          <section className="overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50">
            <div className="p-5 sm:p-6">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                      <RefreshCcw className="h-4 w-4" />
                    </div>

                    <h2 className="text-lg font-bold text-slate-900">
                      How Recurring works
                    </h2>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Create a rule once and HOMIFY can generate the expected
                    activities for you. Each occurrence can later be marked as
                    received, missed, skipped or completed.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <WorkflowStep
                    number="01"
                    label="Rule"
                    icon={Settings2}
                  />

                  <WorkflowStep
                    number="02"
                    label="Schedule"
                    icon={CalendarDays}
                  />

                  <WorkflowStep
                    number="03"
                    label="Actual"
                    icon={CheckCircle2}
                  />

                  <WorkflowStep
                    number="04"
                    label="Report"
                    icon={IndianRupee}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Upcoming */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Upcoming
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  The next recurring activities in your home.
                </p>
              </div>

              <Link
                href=" /calendar"
                className="hidden items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 sm:flex"
              >
                Open Calendar
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {upcomingItems.map((item) => (
                <UpcomingRow key={`${item.name}-${item.date}`} item={item} />
              ))}
            </div>

            <div className="border-t border-slate-100 p-4 sm:hidden">
              <Link
                href=" /calendar"
                className="flex items-center justify-center gap-1 text-sm font-semibold text-indigo-600"
              >
                Open Calendar
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* Recurring Rules */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Recurring Rules
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Everything HOMIFY is currently managing for you.
                </p>
              </div>

              <button className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                <Settings2 className="h-4 w-4" />
                Manage Rules
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {recurringItems.map((item) => (
                <RecurringRow key={item.id} item={item} />
              ))}
            </div>
          </section>

          {/* Bottom insight */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <IndianRupee className="h-5 w-5" />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Your recurring commitments
                </h2>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  You currently have{" "}
                  <span className="font-semibold text-slate-700">
                    {activeCount} active recurring items
                  </span>
                  . These rules help HOMIFY know what should happen regularly
                  so your calendar and reports can be generated automatically.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

/* ---------------------------------------------
   Summary Card
--------------------------------------------- */

function SummaryCard({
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

/* ---------------------------------------------
   Workflow Step
--------------------------------------------- */

function WorkflowStep({
  number,
  label,
  icon: Icon,
}: {
  number: string;
  label: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-xl border border-white bg-white/80 p-3 text-center shadow-sm">
      <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
        <Icon className="h-4 w-4" />
      </div>

      <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-indigo-400">
        {number}
      </p>

      <p className="mt-0.5 text-xs font-semibold text-slate-700">{label}</p>
    </div>
  );
}

/* ---------------------------------------------
   Upcoming Row
--------------------------------------------- */

function UpcomingRow({
  item,
}: {
  item: (typeof upcomingItems)[number];
}) {
  return (
    <div className="flex items-center gap-4 p-4 sm:px-6">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-xl">
        {item.icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900">
          {item.name}
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
          <span>{item.frequency}</span>
          <span>•</span>
          <span>{item.date}</span>
        </div>
      </div>

      <div className="text-right">
        <p className="text-sm font-bold text-slate-900">
          ₹{item.amount.toLocaleString("en-IN")}
        </p>

        <p className="mt-1 text-xs text-slate-400">Expected</p>
      </div>
    </div>
  );
}

/* ---------------------------------------------
   Recurring Rule Row
--------------------------------------------- */

function RecurringRow({
  item,
}: {
  item: (typeof recurringItems)[number];
}) {
  return (
    <div className="p-4 transition hover:bg-slate-50 sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        {/* Item */}
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-2xl">
            {item.icon}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900">
                {item.name}
              </h3>

              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-600">
                Active
              </span>
            </div>

            <p className="mt-1 text-xs text-slate-500">
              {item.category} • {item.type}
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:w-[520px] lg:grid-cols-4">
          <DetailItem
            label="Frequency"
            value={item.frequency}
            icon={RefreshCcw}
          />

          <DetailItem
            label="Quantity"
            value={item.quantity}
            icon={CalendarDays}
          />

          <DetailItem
            label="Expected"
            value={`₹${item.expectedAmount.toLocaleString("en-IN")}`}
            icon={IndianRupee}
          />

          <DetailItem
            label="Next"
            value={item.nextDate}
            icon={Clock3}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-3 lg:justify-end">
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <Store className="h-3.5 w-3.5" />
            <span className="max-w-[120px] truncate">{item.supplier}</span>
          </div>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label={`More options for ${item.name}`}
          >
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------
   Detail Item
--------------------------------------------- */

function DetailItem({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: React.ElementType;
}) {
  return (
    <div>
      <div className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide text-slate-400">
        <Icon className="h-3 w-3" />
        {label}
      </div>

      <p className="mt-1 truncate text-xs font-semibold text-slate-700">
        {value}
      </p>
    </div>
  );
}