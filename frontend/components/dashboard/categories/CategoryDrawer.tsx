"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";



import CategoryForm from "./CategoryForm";
import CategoryPreview from "./CategoryPreview";
import { Category } from "@/lib/categories";

type DrawerMode =
  | "create"
  | "edit"
  | "preview"
  | null;

type CategoryDrawerProps = {
  open: boolean;
  mode: DrawerMode;
  category: Category | null;

  onClose: () => void;

  onSave: (data: {
    name: string;
    slug: string;
    description?: string;
    icon?: string;
    isActive?: boolean;
    fields?: any[];
  }) => Promise<void>;
};

export default function CategoryDrawer({
  open,
  mode,
  category,
  onClose,
  onSave,
}: CategoryDrawerProps) {
  const [mounted, setMounted] = useState(open);

  // Keep mounted during slide-out animation
  useEffect(() => {
    if (open) {
      setMounted(true);

      return;
    }

    const timer = setTimeout(() => {
      setMounted(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [open]);

  // Prevent page scrolling
  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [open]);

  if (!mounted) {
    return null;
  }

  const title =
    mode === "create"
      ? "Add Category"
      : mode === "edit"
        ? "Edit Category"
        : "Preview Category";

  const description =
    mode === "create"
      ? "Create a category and define its dynamic fields."
      : mode === "edit"
        ? "Update category information."
        : "View the category and its dynamic fields.";

  return (
    <>
      {/* Backdrop */}
      <div
        className={`
          fixed inset-0 z-[90]
          bg-slate-950/20
          transition-opacity duration-300
          ${
            open
              ? "opacity-100"
              : "pointer-events-none opacity-0"
          }
        `}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside
        className={`
          fixed right-0 top-0 z-[100]
          flex h-screen w-full max-w-[520px]
          flex-col bg-white shadow-2xl
          transition-transform duration-300
          ease-out
          ${
            open
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between border-b border-slate-200 bg-white px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {title}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {description}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="ml-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="min-h-0 flex-1 overflow-y-auto">
          {mode === "create" && (
            <CategoryForm
              category={null}
              onSave={onSave}
              onCancel={onClose}
            />
          )}

          {mode === "edit" && category && (
            <CategoryForm
              category={category}
              onSave={onSave}
              onCancel={onClose}
            />
          )}

          {mode === "preview" && category && (
            <CategoryPreview
              category={category}
            />
          )}
        </div>
      </aside>
    </>
  );
}