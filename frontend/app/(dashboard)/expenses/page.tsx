"use client";

import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Car,
  ChartNoAxesCombined,
  Check,
  ChevronRight,
  CircleAlert,
  Clock3,
  HeartPlus,
  House,
  IndianRupee,
  Layers,
  Plus,
  ReceiptText,
  RefreshCcw,
  ShoppingBasket,
  ShoppingCart,
  Wallet,
  WalletCards,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { API_ENDPOINTS } from "@/lib/api";

type User = {
  id: string;
  name: string;
};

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

const modules = [
  {
    id: 1,
    name: "Grocery",
    icon: ShoppingBasket,
    color: "bg-green-100 text-green-600",
    href: "/dashboard/modules/grocery",
  },
  {
    id: 2,
    name: "Household",
    icon: House,
    color: "bg-purple-100 text-purple-600",
    href: "/dashboard/modules/household",
  },
  {
    id: 3,
    name: "Travel",
    icon: Car,
    color: "bg-blue-100 text-blue-600",
    href: "/dashboard/modules/travel",
  },
  {
    id: 4,
    name: "Health",
    icon: HeartPlus,
    color: "bg-pink-100 text-pink-600",
    href: "/dashboard/modules/health",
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

    const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const getUser = async () => {
      try {
        const response = await fetch(
          API_ENDPOINTS.auth.me,
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
          }
        );

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        setUser(data.user ?? data);
      } catch (error) {
        console.error("Failed to fetch user:", error);
      }
    };

    getUser();
  }, []);

  const firstName = user?.name?.split(" ")[0] || "User";

  return (
    <div className="min-h-full bg-slate-50">
      <div className="mx-auto w-full max-w-[1600px] space-y-6">

         {/* Dynamic Welcome */}
        <section className="mb-6 rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white shadow-lg sm:p-8">

          <p className="mb-2 text-sm text-indigo-100">
            Personal Dashboard
          </p>

          <h2 className="text-2xl font-bold sm:text-3xl">
            Welcome back, {firstName} 👋
          </h2>

          <p className="mt-2 text-sm text-indigo-100 sm:text-base">
            Manage your household expenses easily.
          </p>

        </section>

        {/* Summary Cards */}
        <section className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-5">

          <div className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">

            <Wallet className="mb-3 text-indigo-600" />

            <p className="text-sm text-slate-500">
              Total Expenses
            </p>

            <h3 className="mt-1 text-xl font-bold">
              ₹0
            </h3>

          </div>

          <div className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">

            <ChartNoAxesCombined className="mb-3 text-green-600" />

            <p className="text-sm text-slate-500">
              Monthly Budget
            </p>

            <h3 className="mt-1 text-xl font-bold">
              ₹0
            </h3>

          </div>

          <div className="col-span-2 rounded-2xl bg-white p-4 shadow-sm lg:col-span-1 lg:p-6">

            <Layers className="mb-3 text-purple-600" />

            <p className="text-sm text-slate-500">
              Total Modules
            </p>

            <h3 className="mt-1 text-xl font-bold">
              {modules.length}
            </h3>

          </div>

        </section>

        {/* Modules */}
        <section>

          <div className="mb-4 flex items-center justify-between">

            <h2 className="text-xl font-bold text-slate-800">
              Explore Modules
            </h2>

            <Link
              href="/dashboard/modules"
              className="text-sm font-medium text-indigo-600"
            >
              View All →
            </Link>

          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">

            {modules.map((module) => {

              const Icon = module.icon;

              return (
                <Link
                  key={module.id}
                  href={module.href}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >

                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${module.color}`}
                  >
                    <Icon size={25} />
                  </div>

                  <h3 className="font-semibold text-slate-800">
                    {module.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    View categories →
                  </p>

                </Link>
              );
            })}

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