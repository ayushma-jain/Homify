"use client";

import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  ChevronRight,
  CircleDollarSign,
  CreditCard,
  IndianRupee,
  Plus,
  Receipt,
  Wallet,
} from "lucide-react";

const transactions = [
  {
    id: 1,
    title: "Salary",
    category: "Income",
    date: "01 Oct 2026",
    amount: 85000,
    type: "income",
    icon: Wallet,
  },
  {
    id: 2,
    title: "Monthly Groceries",
    category: "Groceries",
    date: "02 Oct 2026",
    amount: 2450,
    type: "expense",
    icon: Receipt,
  },
  {
    id: 3,
    title: "Electricity Bill",
    category: "Bills",
    date: "03 Oct 2026",
    amount: 1850,
    type: "expense",
    icon: CreditCard,
  },
  {
    id: 4,
    title: "Freelance Payment",
    category: "Freelance",
    date: "04 Oct 2026",
    amount: 12000,
    type: "income",
    icon: CircleDollarSign,
  },
  {
    id: 5,
    title: "House Help",
    category: "Household",
    date: "05 Oct 2026",
    amount: 3000,
    type: "expense",
    icon: Receipt,
  },
  {
    id: 6,
    title: "Internet Bill",
    category: "Bills",
    date: "06 Oct 2026",
    amount: 799,
    type: "expense",
    icon: CreditCard,
  },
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

export default function MoneyPage() {
  const totalIncome = 97000;
  const totalExpenses = 26250;
  const balance = totalIncome - totalExpenses;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600">
                <IndianRupee className="h-4 w-4" />
                Money Management
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Manage your money
              </h1>

              <p className="mt-1 text-sm text-slate-500 sm:text-base">
                Keep track of your income, expenses and overall balance.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href=" /income"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50"
              >
                <ArrowDownLeft className="h-4 w-4 text-emerald-600" />
                Add Income
              </Link>

              <Link
                href=" /add"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                <Plus className="h-4 w-4" />
                Add Expense
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {/* Balance Card */}
          <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 p-6 text-white shadow-lg sm:p-8">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-medium text-indigo-100">
                  Available Balance
                </p>

                <div className="mt-2 flex items-center gap-1">
                  <IndianRupee className="h-7 w-7 sm:h-8 sm:w-8" />

                  <span className="text-4xl font-bold tracking-tight sm:text-5xl">
                    {balance.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm text-indigo-100">
                  <CalendarDays className="h-4 w-4" />
                  October 2026
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl bg-white/10 p-4 backdrop-blur">
                  <div className="flex items-center gap-2 text-sm text-indigo-100">
                    <ArrowDownLeft className="h-4 w-4 text-emerald-300" />
                    Income
                  </div>

                  <p className="mt-2 text-xl font-bold">
                    ₹{totalIncome.toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="rounded-xl bg-white/10 p-4 backdrop-blur">
                  <div className="flex items-center gap-2 text-sm text-indigo-100">
                    <ArrowUpRight className="h-4 w-4 text-rose-300" />
                    Expenses
                  </div>

                  <p className="mt-2 text-xl font-bold">
                    ₹{totalExpenses.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Summary Cards */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MoneyCard
              title="Total Income"
              amount={totalIncome}
              subtitle="This month"
              icon={ArrowDownLeft}
              iconClass="bg-emerald-50 text-emerald-600"
            />

            <MoneyCard
              title="Total Expenses"
              amount={totalExpenses}
              subtitle="This month"
              icon={ArrowUpRight}
              iconClass="bg-rose-50 text-rose-600"
            />

            <MoneyCard
              title="Savings"
              amount={balance}
              subtitle="Income - expenses"
              icon={Wallet}
              iconClass="bg-indigo-50 text-indigo-600"
            />

            <MoneyCard
              title="Transactions"
              amount={transactions.length}
              subtitle="This month"
              icon={Receipt}
              iconClass="bg-amber-50 text-amber-600"
              isCurrency={false}
            />
          </section>

          {/* Income / Expense Overview */}
          <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Overview */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Money Overview
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Your income and spending this month.
                  </p>
                </div>

                <Link
                  href=" /reports"
                  className="hidden items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 sm:flex"
                >
                  View Reports
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Fake Chart */}
              <div className="mt-8">
                <div className="flex h-56 items-end gap-3 sm:gap-5">
                  {[
                    { month: "May", income: 70, expense: 45 },
                    { month: "Jun", income: 82, expense: 55 },
                    { month: "Jul", income: 75, expense: 50 },
                    { month: "Aug", income: 90, expense: 62 },
                    { month: "Sep", income: 80, expense: 58 },
                    { month: "Oct", income: 100, expense: 48 },
                  ].map((item) => (
                    <div
                      key={item.month}
                      className="flex flex-1 flex-col items-center gap-2"
                    >
                      <div className="flex h-44 w-full items-end justify-center gap-1.5 sm:gap-2">
                        <div
                          className="w-3 rounded-t-md bg-indigo-500 sm:w-5"
                          style={{ height: `${item.income}%` }}
                        />

                        <div
                          className="w-3 rounded-t-md bg-rose-400 sm:w-5"
                          style={{ height: `${item.expense}%` }}
                        />
                      </div>

                      <span className="text-xs font-medium text-slate-400">
                        {item.month}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-center gap-6 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
                    Income
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    Expenses
                  </div>
                </div>
              </div>
            </div>

            {/* Expense Categories */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Expense Categories
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Where your money is going.
                  </p>
                </div>

                <BarChart3 className="h-5 w-5 text-indigo-500" />
              </div>

              <div className="mt-6 space-y-5">
                {expenseCategories.map((category) => (
                  <div key={category.name}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-700">
                        {category.name}
                      </span>

                      <span className="font-semibold text-slate-900">
                        ₹{category.amount.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-indigo-500"
                        style={{
                          width: `${category.percentage * 3}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Recent Transactions */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Recent Transactions
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Your latest income and expenses.
                </p>
              </div>

              <Link
                href=" /reports"
                className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                View all
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {transactions.map((transaction) => (
                <TransactionRow
                  key={transaction.id}
                  transaction={transaction}
                />
              ))}
            </div>
          </section>

          {/* Quick Actions */}
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                Quick Actions
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Common things you may want to do.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <QuickAction
                href=" /income"
                icon={ArrowDownLeft}
                title="Add Income"
                description="Record salary or other income"
              />

              <QuickAction
                href=" /add"
                icon={ArrowUpRight}
                title="Add Expense"
                description="Record a new expense"
              />

              <QuickAction
                href=" /reports"
                icon={BarChart3}
                title="View Reports"
                description="Understand your spending"
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

/* ---------------------------------------------
   Components
--------------------------------------------- */

function MoneyCard({
  title,
  amount,
  subtitle,
  icon: Icon,
  iconClass,
  isCurrency = true,
}: {
  title: string;
  amount: number;
  subtitle: string;
  icon: React.ElementType;
  iconClass: string;
  isCurrency?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconClass}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <p className="mt-5 text-sm font-medium text-slate-500">{title}</p>

      <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
        {isCurrency
          ? `₹${amount.toLocaleString("en-IN")}`
          : amount.toLocaleString("en-IN")}
      </p>

      <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}

function TransactionRow({
  transaction,
}: {
  transaction: (typeof transactions)[number];
}) {
  const Icon = transaction.icon;
  const isIncome = transaction.type === "income";

  return (
    <div className="flex items-center justify-between gap-4 p-4 transition hover:bg-slate-50 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            isIncome
              ? "bg-emerald-50 text-emerald-600"
              : "bg-rose-50 text-rose-600"
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">
            {transaction.title}
          </p>

          <p className="mt-0.5 text-xs text-slate-400">
            {transaction.category} • {transaction.date}
          </p>
        </div>
      </div>

      <div
        className={`shrink-0 text-sm font-bold ${
          isIncome ? "text-emerald-600" : "text-slate-900"
        }`}
      >
        {isIncome ? "+" : "-"}₹
        {transaction.amount.toLocaleString("en-IN")}
      </div>
    </div>
  );
}

function QuickAction({
  href,
  icon: Icon,
  title,
  description,
}: {
  href: string;
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
          <Icon className="h-5 w-5" />
        </div>

        <div className="min-w-0">
          <h3 className="font-semibold text-slate-900">{title}</h3>

          <p className="mt-1 text-xs text-slate-500">{description}</p>
        </div>

        <ChevronRight className="ml-auto h-5 w-5 text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-500" />
      </div>
    </Link>
  );
}