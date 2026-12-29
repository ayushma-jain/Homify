"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  WalletCards,
  RefreshCcw,
  CalendarDays,
  House,
  BarChart3,
  Tags,
} from "lucide-react";

const mainMenu = [
  {
    label: "Dashboard",
    href: "/expenses",
    icon: LayoutDashboard,
  },
  {
    label: "Money",
    href: "/money",
    icon: WalletCards,
  },
  {
    label: "Recurring",
    href: "/recurring",
    icon: RefreshCcw,
  },
  {
    label: "Calendar",
    href: "/calendar",
    icon: CalendarDays,
  },
  {
    label: "Household",
    href: "/household",
    icon: House,
  },
  {
    label: "Categories",
    href: "/categories",
    icon: Tags,
  },
  {
    label: "Reports",
    href: "/reports",
    icon: BarChart3,
  },
];

export default function ExpenseSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/expenses") {
      return pathname === "/expenses";
    }

    return pathname.startsWith(href);
  };

  return (
    <>
      {/* =====================================================
          DESKTOP SIDEBAR
      ====================================================== */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:block">
        <div className="sticky top-16 h-[calc(100vh-4rem)] px-4 py-5">

          {/* Header */}
          <div className="mb-7 px-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20">
                <WalletCards size={19} />
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-800">
                  HOMIFY
                </h2>

                <p className="text-[11px] text-slate-400">
                  Home management
                </p>
              </div>
            </div>
          </div>

          {/* Main Navigation */}
          <nav className="space-y-1.5">
            {mainMenu.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200 ${
                    active
                      ? "bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 shadow-sm"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
                      active
                        ? "bg-blue-100 text-blue-600"
                        : "bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-700"
                    }`}
                  >
                    <Icon size={18} />
                  </span>

                  <span className="flex-1 text-sm font-semibold">
                    {item.label}
                  </span>

                  {active && (
                    <span className="h-2 w-2 rounded-full bg-blue-600" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Quick Tip */}
          <div className="mt-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-white">
            <p className="text-xs font-semibold">
              Manage your home
            </p>

            <p className="mt-1 text-[11px] leading-4 text-slate-400">
              Track money, recurring activities, household tasks and
              everything important in one place.
            </p>
          </div>
        </div>
      </aside>

      {/* =====================================================
          TABLET SIDEBAR
      ====================================================== */}
      <aside className="hidden w-20 shrink-0 border-r border-slate-200 bg-white md:block lg:hidden">
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col items-center gap-2 py-5">

          {/* Logo */}
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20">
            <WalletCards size={19} />
          </div>

          {mainMenu.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.label}
                className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                  active
                    ? "bg-blue-100 text-blue-700"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                }`}
              >
                <Icon size={19} />
              </Link>
            );
          })}
        </div>
      </aside>

      {/* =====================================================
          MOBILE NAVIGATION
      ====================================================== */}
      <div className="border-b border-slate-200 bg-white md:hidden">
        <div className="overflow-x-auto px-4 py-3">
          <div className="flex min-w-max gap-2">
            {mainMenu.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                    active
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                      : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Icon size={15} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}