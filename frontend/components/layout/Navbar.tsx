"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Home,
  Wallet,
  LogIn,
  UserPlus,
  LogOut,
  Calendar,
  Sparkles,
} from "lucide-react";

import LoginForm from "../forms/LoginForm";
import SignupForm from "../forms/SignupForm";
import { API_ENDPOINTS } from "@/lib/api";

type User = {
  id: string;
  name: string;
  email: string;
};

export default function Navbar() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [expenseOpen, setExpenseOpen] = useState(false);

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const [authLoading, setAuthLoading] = useState(true);

  // -----------------------------------
  // Check current session
  // -----------------------------------

  const checkSession = async () => {
    try {
      setAuthLoading(true);

      const response = await fetch(
        API_ENDPOINTS.auth.me,
        {
          credentials: "include",
          cache: "no-store",
        }
      );

      if (!response.ok) {
        setUser(null);
        setIsAuthenticated(false);
        return;
      }

      const data = await response.json();

      if (data.success && data.user) {
        setUser(data.user);
        setIsAuthenticated(true);
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error("Session check failed:", error);

      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    checkSession();
  }, []);

  // -----------------------------------
  // Close menus when route changes
  // -----------------------------------

  useEffect(() => {
    setOpen(false);
    setExpenseOpen(false);
    setIsLoginOpen(false);
    setIsSignupOpen(false);
  }, [pathname]);

  // Lock background scrolling while authentication is open.
  useEffect(() => {
    const isAuthOpen = isLoginOpen || isSignupOpen;
    if (!isAuthOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsLoginOpen(false);
        setIsSignupOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLoginOpen, isSignupOpen]);

  // -----------------------------------
  // Login
  // -----------------------------------

  const handleLogin = () => {
    setOpen(false);
    setIsSignupOpen(false);
    setIsLoginOpen(true);
  };

  // -----------------------------------
  // Signup
  // -----------------------------------

  const handleSignup = () => {
    setOpen(false);
    setIsLoginOpen(false);
    setIsSignupOpen(true);
  };

  // -----------------------------------
  // Logout
  // -----------------------------------

  const handleLogout = async () => {
    try {
      const response = await fetch(
       API_ENDPOINTS.auth.logout,
        {
          method: "POST",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Logout failed");
      }

      setIsAuthenticated(false);
      setUser(null);
      setExpenseOpen(false);
      setOpen(false);

      window.location.href = "/";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/95 shadow-lg shadow-black/10 backdrop-blur-xl">
        <div
          className={`mx-auto flex w-full items-center justify-between px-4 py-3 md:px-6 lg:px-8 ${
            isAuthenticated ? "" : "max-w-7xl"
          }`}
        >

          {/* =========================
              LOGO
          ========================== */}
          <Link
            href="/"
            className="group flex items-center gap-2.5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20 transition group-hover:scale-105">
              <Sparkles
                size={18}
                className="text-white"
              />
            </div>

            <div>
              <div className="text-lg font-bold tracking-tight text-white">
                HOMIFY
              </div>

              <div className="hidden text-[10px] font-medium tracking-widest text-slate-500 md:block">
                HOME MANAGEMENT
              </div>
            </div>
          </Link>
          {/* =========================
              DESKTOP AUTH
          ========================== */}
          <div className="hidden items-center gap-2 md:flex">

            {authLoading ? (
              <div className="h-10 w-32 animate-pulse rounded-xl bg-white/10" />
            ) : isAuthenticated ? (
              <>
                {/* User */}
                <div className="mr-1 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-bold text-white">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>

                  <div className="hidden lg:block">
                    <p className="text-xs text-slate-500">
                      Welcome back
                    </p>

                    <p className="max-w-28 truncate text-sm font-semibold text-white">
                      {user?.name}
                    </p>
                  </div>
                </div>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">

                {/* Login */}
                <div className="relative">
                  <button
                    onClick={handleLogin}
                    className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <LogIn size={16} />
                    Login
                  </button>

                </div>

                {/* Signup */}
                <div className="relative">
                  <button
                    onClick={handleSignup}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/30"
                  >
                    <UserPlus size={16} />
                    Signup
                  </button>

                </div>
              </div>
            )}
          </div>

          {/* =========================
              MOBILE MENU BUTTON
          ========================== */}
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="rounded-xl border border-slate-800 p-2.5 text-slate-300 transition hover:bg-white/10 hover:text-white md:hidden"
            aria-label="Toggle menu"
          >
            {open ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>
        </div>

        {/* =========================
            MOBILE MENU
        ========================== */}
        {open && (
          <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 md:hidden">

            <div className="flex flex-col gap-1">

              {/* Home */}
              <Link
                href="/"
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  pathname === "/"
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Home size={18} />
                Home
              </Link>

              {/* =========================
                  PROTECTED MOBILE LINKS
              ========================== */}
              {!authLoading && isAuthenticated && (
                <>
                  <Link
                    href="/expenses"
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      pathname.startsWith("/expenses")
                        ? "bg-white/10 text-white"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Wallet size={18} />
                    Manage Expense
                  </Link>

                  <Link
                    href="/calendar"
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      pathname.startsWith("/calendar")
                        ? "bg-white/10 text-white"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Calendar size={18} />
                    Calendar View
                  </Link>

                  <div className="my-2 border-t border-slate-800" />

                  {/* Logged-in user */}
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 font-bold text-white">
                        {user?.name?.charAt(0).toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white">
                          {user?.name}
                        </p>

                        <p className="truncate text-xs text-slate-500">
                          {user?.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </>
              )}

              {/* =========================
                  MOBILE AUTH - LOGGED OUT
              ========================== */}
              {!authLoading && !isAuthenticated && (
                <>
                  <div className="my-3 border-t border-slate-800" />

                  <div className="grid grid-cols-2 gap-2">

                    <button
                      onClick={handleLogin}
                      className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                    >
                      <LogIn size={17} />
                      Login
                    </button>

                    <button
                      onClick={handleSignup}
                      className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white"
                    >
                      <UserPlus size={17} />
                      Signup
                    </button>

                  </div>

                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Shared responsive authentication modal */}
      {(isLoginOpen || isSignupOpen) && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-0 backdrop-blur-sm md:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsLoginOpen(false);
              setIsSignupOpen(false);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={isLoginOpen ? "Login" : "Create account"}
            className="
              relative flex h-[100dvh] w-full flex-col
              overflow-hidden bg-white
              md:h-auto md:max-h-[min(92dvh,850px)] md:max-w-[460px]
              md:rounded-3xl md:shadow-2xl
            "
          >
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {isLoginOpen ? (
                <LoginForm
                  onClose={() => setIsLoginOpen(false)}
                  onLoginSuccess={() => {
                    setIsLoginOpen(false);
                    checkSession();
                  }}
                />
              ) : (
                <SignupForm
                  onClose={() => setIsSignupOpen(false)}
                  onSignupSuccess={() => {
                    setIsSignupOpen(false);
                    setIsLoginOpen(true);
                  }}
                />
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}