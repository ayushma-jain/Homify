"use client";

import { useState } from "react";
import {
User,
Mail,
Lock,
Eye,
EyeOff,
X,
ArrowRight,
Sparkles,
Check,
} from "lucide-react";
import { API_ENDPOINTS } from "@/lib/api";

type SignupFormProps = {
onClose: () => void;
onSignupSuccess?: () => void;
};

type FormErrors = {
name?: string;
email?: string;
password?: string;
confirmPassword?: string;
terms?: string;
};

export default function SignupForm({
onClose,
onSignupSuccess,
}: SignupFormProps) {
const [formData, setFormData] = useState({
name: "",
email: "",
password: "",
confirmPassword: "",
terms: false,
});

const [errors, setErrors] = useState<FormErrors>({});
const [loading, setLoading] = useState(false);
const [successMessage, setSuccessMessage] = useState("");
const [apiError, setApiError] = useState("");

const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] =
useState(false);

const handleChange = (
e: React.ChangeEvent<HTMLInputElement>
) => {
const { name, value, type, checked } = e.target;

 
setFormData((previous) => ({
  ...previous,
  [name]: type === "checkbox" ? checked : value,
}));

setErrors((previous) => ({
  ...previous,
  [name]: undefined,
}));

setApiError("");
setSuccessMessage("");
 

};

const validateForm = () => {
const newErrors: FormErrors = {};

 
if (!formData.name.trim()) {
  newErrors.name = "Full name is required";
} else if (formData.name.trim().length < 2) {
  newErrors.name = "Name must be at least 2 characters";
}

if (!formData.email.trim()) {
  newErrors.email = "Email is required";
} else if (
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    formData.email
  )
) {
  newErrors.email = "Please enter a valid email";
}

if (!formData.password) {
  newErrors.password = "Password is required";
} else if (formData.password.length < 8) {
  newErrors.password =
    "Password must be at least 8 characters";
}

if (!formData.confirmPassword) {
  newErrors.confirmPassword =
    "Please confirm your password";
} else if (
  formData.password !== formData.confirmPassword
) {
  newErrors.confirmPassword =
    "Passwords do not match";
}

if (!formData.terms) {
  newErrors.terms =
    "Please accept the Terms & Conditions";
}

setErrors(newErrors);

return Object.keys(newErrors).length === 0;
 

};

const handleSubmit = async (
e: React.FormEvent<HTMLFormElement>
) => {
e.preventDefault();

 
setSuccessMessage("");
setApiError("");

if (!validateForm()) {
  return;
}

try {
  setLoading(true);

  const response = await fetch(
    API_ENDPOINTS.auth.signup,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    if (data.errors) {
      setErrors({
        name: data.errors.name?.[0],
        email: data.errors.email?.[0],
        password: data.errors.password?.[0],
        confirmPassword:
          data.errors.confirmPassword?.[0],
      });
    }

    setApiError(
      data.message || "Unable to create account."
    );

    return;
  }

  setSuccessMessage(
    "Account created successfully! You can now login."
  );

  setFormData({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  onSignupSuccess?.();
} catch (error) {
  console.error("Signup request failed:", error);

  setApiError(
    "Unable to connect to the server. Please try again."
  );
} finally {
  setLoading(false);
}
 

};

return ( <div className="absolute right-0 top-full z-[100] mt-3 w-[400px] max-w-[calc(100vw-2rem)]">
{/* Popup arrow */} <div className="absolute -top-2 right-8 h-4 w-4 rotate-45 border-l border-t border-slate-200 bg-white" />

 
  {/* Main card */}
  <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)]">

    {/* Header */}
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-6 pb-6 pt-5 text-white">

      {/* Decorative circles */}
      <div className="absolute -right-10 -top-12 h-32 w-32 rounded-full bg-white/10" />
      <div className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-white/10" />

      {/* Close */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close signup"
        className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <X size={17} />
      </button>

      {/* Icon */}
      <div className="relative mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
        <Sparkles size={21} />
      </div>

      <div className="relative">
        <h2 className="text-xl font-bold tracking-tight">
          Create your account ✨
        </h2>

        <p className="mt-1 text-sm text-blue-100">
          Start managing your home effortlessly.
        </p>
      </div>
    </div>

    {/* Form */}
    <div className="p-6">

      {/* Success */}
      {successMessage && (
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-green-100 bg-green-50 px-4 py-3">
          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
            <Check size={13} strokeWidth={3} />
          </div>

          <p className="text-sm leading-5 text-green-700">
            {successMessage}
          </p>
        </div>
      )}

      {/* Error */}
      {apiError && (
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3">
          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-600">
            !
          </div>

          <p className="text-sm leading-5 text-red-600">
            {apiError}
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4"
      >

        {/* Name */}
        <div>
          <label
            htmlFor="signup-name"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Full name
          </label>

          <div className="relative">
            <User
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="signup-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={loading}
              autoComplete="name"
              placeholder="Enter your full name"
              className={`w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:bg-white focus:ring-4 focus:ring-blue-500/10 ${
                errors.name
                  ? "border-red-300 focus:border-red-400"
                  : "border-slate-200 focus:border-blue-500"
              }`}
            />
          </div>

          {errors.name && (
            <p className="mt-1.5 text-xs text-red-500">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="signup-email"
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
              id="signup-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
              autoComplete="email"
              placeholder="you@example.com"
              className={`w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:bg-white focus:ring-4 focus:ring-blue-500/10 ${
                errors.email
                  ? "border-red-300 focus:border-red-400"
                  : "border-slate-200 focus:border-blue-500"
              }`}
            />
          </div>

          {errors.email && (
            <p className="mt-1.5 text-xs text-red-500">
              {errors.email}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="signup-password"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Password
          </label>

          <div className="relative">
            <Lock
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
              autoComplete="new-password"
              placeholder="Create a password"
              className={`w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-11 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:bg-white focus:ring-4 focus:ring-blue-500/10 ${
                errors.password
                  ? "border-red-300 focus:border-red-400"
                  : "border-slate-200 focus:border-blue-500"
              }`}
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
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

          {errors.password && (
            <p className="mt-1.5 text-xs text-red-500">
              {errors.password}
            </p>
          )}
        </div>

        {/* Confirm password */}
        <div>
          <label
            htmlFor="signup-confirm-password"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Confirm password
          </label>

          <div className="relative">
            <Lock
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="signup-confirm-password"
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              disabled={loading}
              autoComplete="new-password"
              placeholder="Confirm your password"
              className={`w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-11 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:bg-white focus:ring-4 focus:ring-blue-500/10 ${
                errors.confirmPassword
                  ? "border-red-300 focus:border-red-400"
                  : "border-slate-200 focus:border-blue-500"
              }`}
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
              aria-label={
                showConfirmPassword
                  ? "Hide password"
                  : "Show password"
              }
            >
              {showConfirmPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>

          {errors.confirmPassword && (
            <p className="mt-1.5 text-xs text-red-500">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        {/* Terms */}
        <div className="pt-1">
          <label className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
              disabled={loading}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 accent-blue-600"
            />

            <span className="text-xs leading-5 text-slate-500">
              I agree to the{" "}
              <button
                type="button"
                className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
              >
                Terms & Conditions
              </button>{" "}
              and{" "}
              <button
                type="button"
                className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
              >
                Privacy Policy
              </button>
            </span>
          </label>

          {errors.terms && (
            <p className="mt-1.5 text-xs text-red-500">
              {errors.terms}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="group mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:from-blue-700 hover:to-indigo-700 hover:shadow-blue-500/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Creating account...
            </>
          ) : (
            <>
              Create Account
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </form>

      {/* Login link */}
      <div className="mt-5 border-t border-slate-100 pt-5 text-center">
        <p className="text-sm text-slate-500">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onClose}
            className="font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  </div>
</div>
 

);
}
