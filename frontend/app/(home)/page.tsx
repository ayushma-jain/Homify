"use client";

import {
  ArrowRight,
  BarChart3,
  BellRing,
  Check,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  CreditCard,
  Home,
  ListChecks,
  PiggyBank,
  Receipt,
  Repeat,
  ShoppingCart,
  Sparkles,
  Tags,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative overflow-hidden bg-white">
        {/* Background decorations */}
        <div className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-emerald-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 top-20 h-[30rem] w-[30rem] rounded-full bg-teal-100/60 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-blue-100/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 pt-10 sm:gap-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:pb-28 lg:pt-24">
          {/* Hero content */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-700 sm:text-sm">
              <Sparkles size={15} />
              One simple place for your home
            </div>

            <h1 className="max-w-3xl text-[2.15rem] font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Manage your{" "}
              <span className="text-emerald-600">money & home</span> without
              the mental load.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
              HOMIFY helps you organize income, expenses, groceries, bills,
              debts, savings and everyday household tasks — so everything you
              need is in one place.
            </p>

            <div className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row">
              <a
                href="#features"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 hover:shadow-xl sm:text-base"
              >
                Explore HOMIFY
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#how-it-helps"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:text-base"
              >
                See how it helps
                <ChevronRight size={18} />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 text-xs text-slate-600 sm:mt-8 sm:flex sm:flex-wrap sm:gap-x-6 sm:text-sm">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Check size={13} />
                </span>
                Simple to use
              </div>

              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Check size={13} />
                </span>
                Everything in one place
              </div>

              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Check size={13} />
                </span>
                Designed for everyday life
              </div>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-emerald-200/70 via-teal-100/40 to-blue-100/60 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl sm:rounded-[2rem] sm:p-5 sm:shadow-2xl">
              {/* Browser header */}
              <div className="mb-4 flex items-center gap-2 px-1">
                <div className="h-2.5 w-2.5 rounded-full bg-red-300" />
                <div className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-300" />

                <div className="ml-2 flex h-7 flex-1 items-center rounded-lg bg-slate-100 px-3">
                  <span className="text-[10px] text-slate-400">
                    homify.app/dashboard
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-2.5 sm:rounded-2xl sm:p-5">
                {/* Dashboard heading */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Good morning 👋
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                      Your home overview
                    </h3>
                  </div>

                  <div className="hidden rounded-lg bg-white px-3 py-2 text-xs font-semibold text-slate-500 shadow-sm sm:block">
                    September
                  </div>
                </div>

                {/* Balance */}
                <div className="mt-3 rounded-xl bg-gradient-to-br from-slate-950 to-slate-800 p-3.5 text-white shadow-lg sm:mt-4 sm:rounded-2xl sm:p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400">
                        Available balance
                      </p>

                      <p className="mt-1 text-2xl font-black sm:text-3xl">
                        ₹32,660
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                      <Wallet size={20} />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs">
                    <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-1 font-semibold text-emerald-400">
                      <TrendingUp size={13} />
                      8.2%
                    </span>

                    <span className="text-slate-400">
                      compared with last month
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3">
                  <DashboardStat
                    icon={<TrendingUp size={16} />}
                    label="Income"
                    amount="₹85,000"
                    iconClass="bg-emerald-50 text-emerald-600"
                  />

                  <DashboardStat
                    icon={<TrendingDown size={16} />}
                    label="Expenses"
                    amount="₹52,340"
                    iconClass="bg-rose-50 text-rose-500"
                  />
                </div>

                {/* Quick actions */}
                <div className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-2">
                  <QuickAction
                    icon={<TrendingUp size={15} />}
                    label="Income"
                  />
                  <QuickAction
                    icon={<Receipt size={15} />}
                    label="Expense"
                  />
                  <QuickAction
                    icon={<ShoppingCart size={15} />}
                    label="Grocery"
                  />
                </div>

                {/* Activity */}
                <div className="mt-3 rounded-xl bg-white p-3 shadow-sm sm:rounded-2xl sm:p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold">Recent activity</p>

                    <span className="text-xs font-semibold text-emerald-600">
                      View all
                    </span>
                  </div>

                  <div className="mt-3 space-y-3">
                    <ActivityRow
                      icon={<ShoppingCart size={15} />}
                      title="Grocery"
                      subtitle="Today"
                      amount="-₹2,450"
                    />

                    <ActivityRow
                      icon={<CircleDollarSign size={15} />}
                      title="Salary"
                      subtitle="Sep 1"
                      amount="+₹85,000"
                      positive
                    />

                    <ActivityRow
                      icon={<CreditCard size={15} />}
                      title="Electricity"
                      subtitle="Sep 5"
                      amount="-₹2,340"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating insight */}
            <div className="absolute -bottom-4 -left-2 hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-xl sm:block md:-left-8">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <BarChart3 size={18} />
                </div>

                <div>
                  <p className="text-[10px] font-medium text-slate-400">
                    Monthly insight
                  </p>
                  <p className="text-xs font-bold text-slate-800">
                    Spending is under control
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          PROBLEM / BENEFIT STRIP
      ========================================================= */}
      <section className="border-y border-slate-200 bg-slate-950 py-8 text-white sm:py-10">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-3 md:gap-6">
          <BenefitStrip
            icon={<Wallet size={20} />}
            title="Know your money"
            description="See income, expenses and available balance clearly."
          />

          <BenefitStrip
            icon={<ClipboardList size={20} />}
            title="Remember what matters"
            description="Keep bills, recurring payments and household tasks organized."
          />

          <BenefitStrip
            icon={<Home size={20} />}
            title="Manage your home"
            description="Bring everyday household information into one simple system."
          />
        </div>
      </section>

      {/* =========================================================
          FEATURES
      ========================================================= */}
      <section id="features" className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <SectionHeading
            eyebrow="ONE HOME MANAGEMENT SPACE"
            title="Everything you need to stay organized"
            description="HOMIFY brings the everyday things you manage at home into one place, so you spend less time remembering and searching — and more time actually managing."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<Wallet />}
              title="Income & Expenses"
              description="Record your monthly income and everyday expenses so you always know where your money is going."
              benefit="Know your actual monthly cash flow"
              iconClass="bg-emerald-50 text-emerald-600"
            />

            <FeatureCard
              icon={<ShoppingCart />}
              title="Grocery Management"
              description="Keep your shopping list and grocery spending together instead of relying on notes or scattered messages."
              benefit="Shop with a clear list and budget"
              iconClass="bg-amber-50 text-amber-600"
            />

            <FeatureCard
              icon={<CreditCard />}
              title="Debts & Udhaar"
              description="Track money you have borrowed and money others need to return, with clear records."
              benefit="Never lose track of who owes what"
              iconClass="bg-violet-50 text-violet-600"
            />

            <FeatureCard
              icon={<Repeat />}
              title="Recurring Payments"
              description="Keep recurring bills and regular payments visible so important monthly expenses don't get forgotten."
              benefit="Stay ahead of regular payments"
              iconClass="bg-blue-50 text-blue-600"
            />

            <FeatureCard
              icon={<PiggyBank />}
              title="Budgets & Savings"
              description="Set spending limits and savings goals to give your money a purpose instead of simply tracking it."
              benefit="Plan where your money should go"
              iconClass="bg-pink-50 text-pink-600"
            />

            <FeatureCard
              icon={<BarChart3 />}
              title="Reports & Insights"
              description="Understand your spending patterns with simple summaries that help you see what is changing month by month."
              benefit="Turn records into useful insights"
              iconClass="bg-cyan-50 text-cyan-600"
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          HOW IT HELPS
      ========================================================= */}
      <section
        id="how-it-helps"
        className="relative overflow-hidden bg-slate-50 py-14 sm:py-20 lg:py-24"
      >
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="WHY HOMIFY"
            title="From scattered information to a clear home overview"
            description="The goal isn't to give you more things to manage. It's to make the things you already manage easier to see and organize."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:items-center">
            {/* Left visual */}
            <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-xl sm:p-6">
              <div className="rounded-2xl bg-slate-950 p-5 text-white sm:p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">
                      September overview
                    </p>
                    <h3 className="mt-1 text-xl font-bold">
                      Your home at a glance
                    </h3>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <Home size={19} />
                  </div>
                </div>

                {/* Progress */}
                <div className="mt-7">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      Monthly budget used
                    </span>
                    <span className="font-bold text-white">68%</span>
                  </div>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: "68%" }}
                    />
                  </div>
                </div>

                {/* Mini categories */}
                <div className="mt-7 grid grid-cols-2 gap-3">
                  <MiniCategory
                    icon={<ShoppingCart size={15} />}
                    name="Food"
                    amount="₹12,400"
                    percentage="32%"
                  />

                  <MiniCategory
                    icon={<Receipt size={15} />}
                    name="Bills"
                    amount="₹7,500"
                    percentage="19%"
                  />

                  <MiniCategory
                    icon={<CreditCard size={15} />}
                    name="Shopping"
                    amount="₹6,200"
                    percentage="12%"
                  />

                  <MiniCategory
                    icon={<PiggyBank size={15} />}
                    name="Savings"
                    amount="₹10,000"
                    percentage="25%"
                  />
                </div>
              </div>
            </div>

            {/* Right explanation */}
            <div className="lg:pl-6">
              <div className="space-y-6">
                <HowItHelpsItem
                  number="01"
                  title="Stop keeping everything in your head"
                  description="Instead of remembering upcoming bills, expenses, grocery needs and debts, record them once and keep them accessible."
                  icon={<BellRing size={20} />}
                />

                <HowItHelpsItem
                  number="02"
                  title="Understand where your money goes"
                  description="Categorize expenses and see simple summaries so monthly spending becomes easier to understand."
                  icon={<BarChart3 size={20} />}
                />

                <HowItHelpsItem
                  number="03"
                  title="Plan instead of only tracking"
                  description="Budgets, savings goals and recurring payments help you move from simply recording the past to planning ahead."
                  icon={<PiggyBank size={20} />}
                />

                <HowItHelpsItem
                  number="04"
                  title="Keep household information together"
                  description="HOMIFY is designed to grow beyond expenses into a practical home-management space."
                  icon={<Home size={20} />}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FEATURE CATEGORIES
      ========================================================= */}
      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <CategoryCard
              icon={<CircleDollarSign />}
              title="Money"
              description="Keep your household finances clear and organized."
              items={[
                "Income",
                "Expenses",
                "Budgets",
                "Savings goals",
              ]}
              className="bg-emerald-50/70"
            />

            <CategoryCard
              icon={<ClipboardList />}
              title="Everyday"
              description="Manage the small things that are easy to forget."
              items={[
                "Grocery lists",
                "Bills",
                "Recurring payments",
                "Reminders",
              ]}
              className="bg-blue-50/70"
            />

            <CategoryCard
              icon={<Tags />}
              title="Organization"
              description="Create a structure that works for your household."
              items={[
                "Categories",
                "Payment methods",
                "Debt tracking",
                "Reports",
              ]}
              className="bg-violet-50/70"
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          HOW IT WORKS
      ========================================================= */}
      <section id="how-it-works" className="bg-slate-50 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <SectionHeading
            eyebrow="HOW IT WORKS"
            title="Simple enough to use every day"
            description="You don't need complicated spreadsheets or financial knowledge. Start with the things you already manage."
          />

          <div className="relative mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
            <Step
              number="01"
              icon={<ListChecks />}
              title="Add what you already manage"
              description="Enter income, expenses, groceries, bills, debts and other household information as they happen."
            />

            <Step
              number="02"
              icon={<Tags />}
              title="Organize it"
              description="Use categories and structured records so information stays easy to find later."
            />

            <Step
              number="03"
              icon={<BarChart3 />}
              title="Understand & plan"
              description="Use your overview, budgets and insights to understand your household and plan ahead."
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          CTA
      ========================================================= */}
      <section id="start" className="bg-slate-50 px-4 pb-14 sm:px-8 sm:pb-20 lg:pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-5 py-12 text-center text-white shadow-2xl sm:rounded-[2rem] sm:px-10 sm:py-20">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 shadow-lg shadow-emerald-500/20">
              <Home size={25} />
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-emerald-400">
              Your home, organized
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Make managing home life feel simpler.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Bring your money, expenses, groceries, bills, debts and plans
              together in one place with HOMIFY.
            </p>

            <a
              href="#features"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-400 sm:text-base"
            >
              Explore HOMIFY
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================
   COMPONENTS
========================================================= */

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600 sm:text-sm">
        {eyebrow}
      </p>

      <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl lg:text-[2.7rem]">
        {title}
      </h2>

      <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
        {description}
      </p>
    </div>
  );
}

function DashboardStat({
  icon,
  label,
  amount,
  iconClass,
}: {
  icon: React.ReactNode;
  label: string;
  amount: string;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-3 shadow-sm sm:p-4">
      <div className="flex items-center gap-2">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-lg ${iconClass}`}
        >
          {icon}
        </div>

        <span className="text-xs font-semibold text-slate-500">
          {label}
        </span>
      </div>

      <p className="mt-2 text-base font-black text-slate-900 sm:text-lg">
        {amount}
      </p>
    </div>
  );
}

function QuickAction({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2.5 text-[10px] font-semibold text-slate-600 shadow-sm sm:text-xs">
      {icon}
      {label}
    </div>
  );
}

function ActivityRow({
  icon,
  title,
  subtitle,
  amount,
  positive = false,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  amount: string;
  positive?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
          {icon}
        </div>

        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-slate-800">
            {title}
          </p>
          <p className="text-[10px] text-slate-400">{subtitle}</p>
        </div>
      </div>

      <span
        className={`shrink-0 text-xs font-bold ${
          positive ? "text-emerald-600" : "text-slate-700"
        }`}
      >
        {amount}
      </span>
    </div>
  );
}

function BenefitStrip({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-400">
        {icon}
      </div>

      <div>
        <h3 className="text-sm font-bold">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  benefit,
  iconClass,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  benefit: string;
  iconClass: string;
}) {
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl sm:p-6">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconClass}`}
      >
        {icon}
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-slate-600">
        {description}
      </p>

      <div className="mt-auto pt-5">
        <div className="flex items-start gap-2 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">
          <Check className="mt-0.5 shrink-0 text-emerald-500" size={15} />
          <span>{benefit}</span>
        </div>
      </div>
    </div>
  );
}

function HowItHelpsItem({
  number,
  title,
  description,
  icon,
}: {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex shrink-0 flex-col items-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
          {icon}
        </div>

        <div className="mt-2 text-[10px] font-black text-slate-300">
          {number}
        </div>
      </div>

      <div className="pb-2">
        <h3 className="text-base font-bold text-slate-900 sm:text-lg">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          {description}
        </p>
      </div>
    </div>
  );
}

function MiniCategory({
  icon,
  name,
  amount,
  percentage,
}: {
  icon: React.ReactNode;
  name: string;
  amount: string;
  percentage: string;
}) {
  return (
    <div className="rounded-xl bg-white/5 p-3">
      <div className="flex items-center gap-2">
        <span className="text-emerald-400">{icon}</span>
        <span className="text-xs font-semibold text-slate-300">{name}</span>
      </div>

      <div className="mt-2 flex items-end justify-between">
        <span className="text-sm font-bold">{amount}</span>
        <span className="text-[10px] text-slate-500">{percentage}</span>
      </div>
    </div>
  );
}

function CategoryCard({
  icon,
  title,
  description,
  items,
  className,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  items: string[];
  className: string;
}) {
  return (
    <div className={`rounded-3xl border border-slate-200 p-6 ${className}`}>
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm">
        {icon}
      </div>

      <h3 className="mt-5 text-xl font-bold">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>

      <div className="mt-5 grid grid-cols-2 gap-2">
        {items.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded-lg bg-white/80 px-3 py-2 text-xs font-medium text-slate-600"
          >
            <Check size={13} className="shrink-0 text-emerald-500" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function Step({
  number,
  icon,
  title,
  description,
}: {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <span className="text-sm font-black text-emerald-600">{number}</span>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          {icon}
        </div>
      </div>

      <h3 className="mt-6 text-xl font-bold text-slate-900">{title}</h3>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        {description}
      </p>
    </div>
  );
}