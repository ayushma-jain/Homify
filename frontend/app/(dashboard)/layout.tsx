"use client";

import ExpenseSidebar from "@/components/expenses/ExpenseSidebar";
import { usePathname } from "next/navigation";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isHomePage = pathname === "/";

  return (
    <div className="flex min-h-screen flex-col">
      {/* Expense pages */}
      {!isHomePage ? (
        <div className="flex flex-1">
          {/* Sidebar */}
          <ExpenseSidebar />

          {/* Page Content */}
          <main className="min-w-0 flex-1 p-5">
            {children}
          </main>
        </div>
      ) : (
        /* Public homepage */
        <main className="flex-1">
          {children}
        </main>
      )}
    </div>
  );
}