"use client";

import { useState } from "react";
import {
Eye,
EyeOff,
Mail,
Lock,
X,
ArrowRight,
Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { API_ENDPOINTS } from "@/lib/api";

type LoginFormProps = {
onClose: () => void;
onLoginSuccess?: () => void;
};

export default function LoginForm({
onClose,
onLoginSuccess,
}: LoginFormProps) {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const [showPassword, setShowPassword] = useState(false);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const router = useRouter();

const handleSubmit = async (
e: React.FormEvent<HTMLFormElement>
) => {
e.preventDefault();

 
setError("");
setLoading(true);

try {
  const response = await fetch(
    API_ENDPOINTS.auth.login,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        email,
        password,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  if (data.success) {
    console.log("Logged in:", data.user);

   if (typeof onLoginSuccess === "function") {
      onLoginSuccess();
    }
    
    onClose();
    router.push("/expenses");
  }
} catch (error) {
  console.error("Login error:", error);

  setError(
    error instanceof Error
      ? error.message
      : "Something went wrong. Please try again."
  );
} finally {
  setLoading(false);
}
 

};

return ( <div className="absolute right-0 top-full z-[100] mt-3 w-[380px] max-w-[calc(100vw-2rem)]">
{/* Arrow */} <div className="absolute -top-2 right-8 h-4 w-4 rotate-45 border-l border-t border-slate-200 bg-white" />

 
  {/* Main Card */}
  <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)]">

    {/* Top decorative section */}
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-6 pb-7 pt-6 text-white">

      {/* Decorative circles */}
      <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/10" />
      <div className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-white/10" />

      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
        aria-label="Close login"
      >
        <X size={17} />
      </button>

      {/* Icon */}
      <div className="relative mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
        <Sparkles size={21} />
      </div>

      <div className="relative">
        <h2 className="text-xl font-bold tracking-tight">
          Welcome back 👋
        </h2>

        <p className="mt-1 text-sm text-blue-100">
          Login to manage your home effortlessly.
        </p>
      </div>
    </div>

    {/* Form section */}
    <div className="p-6">

      {/* Error */}
      {error && (
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3">
          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-600">
            !
          </div>

          <p className="text-sm leading-5 text-red-600">
            {error}
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        {/* Email */}
        <div>
          <label
            htmlFor="login-email"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Email address
          </label>

          <div className="relative">
            <Mail
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-slate-700"
            >
              Password
            </label>

            <button
              type="button"
              className="text-xs font-medium text-blue-600 hover:text-blue-700"
              onClick={() => {
                console.log("Forgot password clicked");
              }}
            >
              Forgot password?
            </button>
          </div>

          <div className="relative">
            <Lock
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-11 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>
        </div>

        {/* Login button */}
        <button
          type="submit"
          disabled={loading}
          className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:from-blue-700 hover:to-indigo-700 hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Logging in...
            </>
          ) : (
            <>
              Login
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </form>

      {/* Footer */}
      <div className="mt-6 border-t border-slate-100 pt-5 text-center">
        <p className="text-sm text-slate-500">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={() => {
              // You can connect this to your Signup popup later
              console.log("Signup clicked");
            }}
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Create one
          </button>
        </p>
      </div>
    </div>
  </div>
</div>


);
}
