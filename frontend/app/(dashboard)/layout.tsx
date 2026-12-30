
"use client";

import ExpenseBottomNavbar from "@/components/expenses/ExpenseBottomNavbar";
import ExpenseSidebar from "@/components/expenses/ExpenseSidebar";

import { usePathname } from "next/navigation";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isHomePage = pathname === "/";
  const isAuthPage =
    pathname === "/login" || pathname === "/signup";

  if (isHomePage || isAuthPage) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <ExpenseSidebar />

      <main className="min-w-0 flex-1 p-4 pb-24 md:p-6 md:pb-6">
        {children}
      </main>

      <ExpenseBottomNavbar />
    </div>
  );
}
