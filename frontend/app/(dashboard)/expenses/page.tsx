"use client";

import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  CircleAlert,
  Clock3,
  IndianRupee,
  Plus,
  ReceiptText,
  RefreshCcw,
  ShoppingCart,
  WalletCards,
  X,
} from "lucide-react";

const todayItems = [
  {
    id: 1,
    name: "Milk",
    category: "Groceries",
    time: "7:00 AM",
    amount: 120,
    icon: "🥛",
    status: "received",
  },
  {
    id: 2,
    name: "Newspaper",
    category: "Household",
    time: "8:00 AM",
    amount: 5,
    icon: "📰",
    status: "received",
  },
  {
    id: 3,
    name: "Maid",
    category: "Services",
    time: "10:00 AM",
    amount: 3000,
    icon: "🧹",
    status: "pending",
  },
];

const upcomingItems = [
  {
    id: 1,
    date: "Tomorrow",
    title: "Milk",
    subtitle: "Daily recurring",
    amount: "₹120",
    icon: "🥛",
  },
  {
    id: 2,
    date: "Tomorrow",
    title: "Newspaper",
    subtitle: "Daily recurring",
    amount: "₹5",
    icon: "📰",
  },
  {
    id: 3,
    date: "5 Oct",
    title: "Netflix",
    subtitle: "Subscription",
    amount: "₹649",
    icon: "💳",
  },
  {
    id: 4,
    date: "10 Oct",
    title: "Electricity Bill",
    subtitle: "Monthly bill",
    amount: "~₹2,500",
    icon: "💡",
  },
];

const transactions = [
  {
    id: 1,
    title: "Milk",
    category: "Groceries",
    date: "Today, 7:05 AM",
    amount: -120,
    icon: "🥛",
  },
  {
    id: 2,
    title: "Salary",
    category: "Income",
    date: "1 Oct 2026",
    amount: 85000,
    icon: "💰",
  },
  {
    id: 3,
    title: "Electricity",
    category: "Bills",
    date: "30 Sep 2026",
    amount: -2350,
    icon: "💡",
  },
  {
    id: 4,
    title: "Grocery Shopping",
    category: "Groceries",
    date: "29 Sep 2026",
    amount: -1240,
    icon: "🛒",
  },
];

const spendingCategories = [
  {
    name: "Groceries",
    amount: 12400,
    percentage: 48,
  },
  {
    name: "Bills",
    amount: 8500,
    percentage: 33,
  },
  {
    name: "Household",
    amount: 6200,
    percentage: 24,
  },
  {
    name: "Transport",
    amount: 4200,
    percentage: 16,
  },
];

export default function ExpensesDashboard() {
  return (
    <div className="min-h-full bg-slate-50">
      <div className="mx-auto w-full max-w-[1600px] space-y-6">

        {/* =====================================================
            HEADER
        ====================================================== */}
        <section className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 text-white shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <div className="mb-2 flex items-center gap-2 text-sm text-slate-400">
                <CalendarDays size={15} />
                <span>Thursday, 1 October 2026</span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Good Morning, Ayushma 👋
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                Here&apos;s what&apos;s happening with your money and home
                today.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                href=" /income"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                <ArrowUpRight size={17} />
                Add Income
              </Link>

              <Link
                href=" /add"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                <Plus size={17} />
                Add Expense
              </Link>
            </div>
          </div>
        </section>

        {/* =====================================================
            FINANCIAL SUMMARY
        ====================================================== */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <SummaryCard
            title="Available Balance"
            value="₹32,660"
            subtitle="Current balance"
            icon={<WalletCards size={19} />}
            iconClass="bg-blue-50 text-blue-600"
            trend="+8.2%"
            trendUp
          />

          <SummaryCard
            title="Income"
            value="₹85,000"
            subtitle="This month"
            icon={<ArrowUpRight size={19} />}
            iconClass="bg-emerald-50 text-emerald-600"
            trend="+12.4%"
            trendUp
          />

          <SummaryCard
            title="Expenses"
            value="₹52,340"
            subtitle="This month"
            icon={<ArrowDownRight size={19} />}
            iconClass="bg-rose-50 text-rose-600"
            trend="+4.8%"
            trendUp={false}
          />

          <SummaryCard
            title="Recurring"
            value="₹14,250"
            subtitle="Expected this month"
            icon={<RefreshCcw size={19} />}
            iconClass="bg-violet-50 text-violet-600"
            trend="12 active"
            trendUp
          />
        </section>

        {/* =====================================================
            MAIN GRID
        ====================================================== */}
        <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">

          {/* TODAY */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Today&apos;s Household
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Your scheduled household activities
                </p>
              </div>

              <Link
                href=" /calendar"
                className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                Calendar
                <ChevronRight size={14} />
              </Link>
            </div>

            <div className="space-y-3">
              {todayItems.map((item) => (
                <TodayItem
                  key={item.id}
                  item={item}
                />
              ))}
            </div>

            <Link
              href=" /calendar"
              className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              <CalendarDays size={15} />
              View today&apos;s schedule
            </Link>
          </div>

          {/* UPCOMING */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Upcoming
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  What&apos;s coming next
                </p>
              </div>

              <Link
                href=" /recurring"
                className="flex items-center gap-1 text-xs font-semibold text-blue-600"
              >
                View all
                <ChevronRight size={14} />
              </Link>
            </div>

            <div className="space-y-1">
              {upcomingItems.map((item) => (
                <UpcomingItem
                  key={item.id}
                  item={item}
                />
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            SECOND ROW
        ====================================================== */}
        <section className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">

          {/* SPENDING */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Spending Overview
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Where your money went this month
                </p>
              </div>

              <Link
                href=" /reports"
                className="text-xs font-semibold text-blue-600"
              >
                Reports
              </Link>
            </div>

            <div className="mb-6">
              <p className="text-xs text-slate-400">
                Total spending
              </p>

              <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                ₹52,340
              </p>
            </div>

            <div className="space-y-5">
              {spendingCategories.map((category) => (
                <SpendingRow
                  key={category.name}
                  {...category}
                />
              ))}
            </div>
          </div>

          {/* RECENT TRANSACTIONS */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Recent Transactions
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Your latest income and expenses
                </p>
              </div>

              <Link
                href=" /money"
                className="flex items-center gap-1 text-xs font-semibold text-blue-600"
              >
                View all
                <ChevronRight size={14} />
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {transactions.map((transaction) => (
                <TransactionRow
                  key={transaction.id}
                  {...transaction}
                />
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            QUICK ACCESS
        ====================================================== */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Quick Access
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Common things you may want to manage
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <QuickAccessCard
              href=" /money"
              icon={<WalletCards size={20} />}
              title="Manage Money"
              description="Income, expenses and transactions"
              className="bg-blue-50 text-blue-600"
            />

            <QuickAccessCard
              href=" /recurring"
              icon={<RefreshCcw size={20} />}
              title="Recurring"
              description="Manage regular household activities"
              className="bg-violet-50 text-violet-600"
            />

            <QuickAccessCard
              href=" /household"
              icon={<ShoppingCart size={20} />}
              title="Household"
              description="Groceries, bills and services"
              className="bg-emerald-50 text-emerald-600"
            />

            <QuickAccessCard
              href=" /reports"
              icon={<ReceiptText size={20} />}
              title="Reports"
              description="Understand your monthly spending"
              className="bg-orange-50 text-orange-600"
            />

          </div>
        </section>

        {/* =====================================================
            MONTHLY INSIGHT
        ====================================================== */}
        <section className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow-lg shadow-blue-600/10 sm:p-7">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <CircleAlert size={20} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-100">
                  Monthly Insight
                </p>

                <h3 className="mt-1 text-lg font-bold">
                  Your recurring expenses are ₹1,240 higher than last month.
                </h3>

                <p className="mt-1 max-w-2xl text-sm leading-5 text-blue-100">
                  Review your recurring subscriptions and household services
                  to see where you can reduce unnecessary spending.
                </p>
              </div>
            </div>

            <Link
              href=" /reports"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-blue-700 transition hover:bg-blue-50"
            >
              View Report
              <ChevronRight size={15} />
            </Link>

          </div>
        </section>

      </div>
    </div>
  );
}

/* ============================================================
   SUMMARY CARD
============================================================ */

function SummaryCard({
  title,
  value,
  subtitle,
  icon,
  iconClass,
  trend,
  trendUp,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  iconClass: string;
  trend: string;
  trendUp: boolean;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-400">
            {title}
          </p>

          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
        </div>

        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-[11px] text-slate-400">
          {subtitle}
        </span>

        <span
          className={`text-[11px] font-semibold ${
            trendUp ? "text-emerald-600" : "text-rose-600"
          }`}
        >
          {trend}
        </span>
      </div>
    </div>
  );
}

/* ============================================================
   TODAY ITEM
============================================================ */

function TodayItem({
  item,
}: {
  item: {
    name: string;
    category: string;
    time: string;
    amount: number;
    icon: string;
    status: string;
  };
}) {
  const received = item.status === "received";

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3 transition hover:border-slate-200 hover:bg-slate-50">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-xl">
        {item.icon}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-sm font-semibold text-slate-800">
            {item.name}
          </p>

          <span className="hidden rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500 sm:inline-block">
            {item.category}
          </span>
        </div>

        <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-400">
          <Clock3 size={12} />
          {item.time}

          <span>•</span>

          ₹{item.amount.toLocaleString("en-IN")}
        </div>
      </div>

      {received ? (
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1.5 text-[10px] font-semibold text-emerald-600">
          <Check size={12} />
          Received
        </span>
      ) : (
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1.5 text-[10px] font-semibold text-amber-600">
          <Clock3 size={12} />
          Pending
        </span>
      )}
    </div>
  );
}

/* ============================================================
   UPCOMING ITEM
============================================================ */

function UpcomingItem({
  item,
}: {
  item: {
    date: string;
    title: string;
    subtitle: string;
    amount: string;
    icon: string;
  };
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl px-2 py-3 transition hover:bg-slate-50">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-lg">
        {item.icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-800">
          {item.title}
        </p>

        <p className="mt-0.5 text-[11px] text-slate-400">
          {item.subtitle}
        </p>
      </div>

      <div className="text-right">
        <p className="text-[11px] font-semibold text-blue-600">
          {item.date}
        </p>

        <p className="mt-1 text-xs font-semibold text-slate-700">
          {item.amount}
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   SPENDING ROW
============================================================ */

function SpendingRow({
  name,
  amount,
  percentage,
}: {
  name: string;
  amount: number;
  percentage: number;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-600">
          {name}
        </span>

        <span className="text-xs font-semibold text-slate-800">
          ₹{amount.toLocaleString("en-IN")}
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-blue-500 transition-all"
          style={{
            width: `${Math.min(percentage * 1.5, 100)}%`,
          }}
        />
      </div>
    </div>
  );
}

/* ============================================================
   TRANSACTION ROW
============================================================ */

function TransactionRow({
  title,
  category,
  date,
  amount,
  icon,
}: {
  title: string;
  category: string;
  date: string;
  amount: number;
  icon: string;
}) {
  const isIncome = amount > 0;

  return (
    <div className="flex items-center gap-3 py-3.5">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-lg">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-800">
          {title}
        </p>

        <p className="mt-0.5 text-[11px] text-slate-400">
          {category} • {date}
        </p>
      </div>

      <div
        className={`text-sm font-bold ${
          isIncome ? "text-emerald-600" : "text-slate-800"
        }`}
      >
        {isIncome ? "+" : "-"}₹
        {Math.abs(amount).toLocaleString("en-IN")}
      </div>
    </div>
  );
}

/* ============================================================
   QUICK ACCESS CARD
============================================================ */

function QuickAccessCard({
  href,
  icon,
  title,
  description,
  className,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  className: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
    >
      <div className="flex items-start gap-3">

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${className}`}
        >
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-800">
            {title}
          </p>

          <p className="mt-1 text-[11px] leading-4 text-slate-400">
            {description}
          </p>
        </div>

        <ChevronRight
          size={16}
          className="mt-1 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-500"
        />
      </div>
    </Link>
  );
}