
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Home,
  WalletCards,
  RefreshCcw,
  CalendarDays,
  MoreHorizontal,
  House,
  Tags,
  BarChart3,
  X,
} from "lucide-react";

import { mainMenu, isMenuActive } from "./ExpenseSidebar";

export default function ExpenseBottomNavbar() {
  const pathname = usePathname();
  const [showMore, setShowMore] = useState(false);

  const primaryItems = mainMenu.slice(0, 4);
  const moreItems = mainMenu.slice(4);

  const moreActive = moreItems.some(item =>
    isMenuActive(pathname, item.href)
  );

  return (
    <>
      {/* More Menu */}
      {showMore && (
        <div
          className="fixed inset-0 z-[60] bg-black/30 md:hidden"
          onClick={() => setShowMore(false)}
        >
          <div
            className="absolute bottom-20 left-3 right-3 rounded-2xl bg-white p-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold text-slate-800">More</h3>
              <button onClick={() => setShowMore(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {moreItems.map((item) => {
                const Icon = item.icon;
                const active = isMenuActive(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setShowMore(false)}
                    className={`flex flex-col items-center gap-2 rounded-xl p-3 ${
                      active ? "bg-blue-50 text-blue-600" : "text-slate-600"
                    }`}
                  >
                    <Icon size={22} />
                    <span className="text-xs font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
        <div className="flex h-16 items-center justify-around">
          {primaryItems.map((item, index) => {
            const Icon = item.icon;
            const active = isMenuActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex h-full flex-1 flex-col items-center justify-center gap-1 ${
                  active ? "text-blue-600" : "text-slate-500"
                }`}
              >
                <Icon size={21} strokeWidth={active ? 2.5 : 1.8} />
                <span className="text-[10px] font-semibold">
                  {item.label}
                </span>
              </Link>
            );
          })}

          <button
            onClick={() => setShowMore(!showMore)}
            className={`flex h-full flex-1 flex-col items-center justify-center gap-1 ${
              moreActive || showMore ? "text-blue-600" : "text-slate-500"
            }`}
          >
            <MoreHorizontal size={23} />
            <span className="text-[10px] font-semibold">More</span>
          </button>
        </div>
      </nav>
    </>
  );
}
