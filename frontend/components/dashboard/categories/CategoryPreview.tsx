"use client";

import { Category, CategoryField } from "@/lib/categories";
import {
  CalendarDays,
  Check,
  CheckSquare,
  CircleDollarSign,
  Hash,
  List,
  Type,
} from "lucide-react";



type CategoryPreviewProps = {
  category: Category;
};

function getFieldIcon(type: CategoryField["type"]) {
  switch (type) {
    case "NUMBER":
      return <Hash size={16} />;

    case "CURRENCY":
      return <CircleDollarSign size={16} />;

    case "SELECT":
      return <List size={16} />;

    case "DATE":
      return <CalendarDays size={16} />;

    case "CHECKBOX":
      return <CheckSquare size={16} />;

    default:
      return <Type size={16} />;
  }
}

function getFieldTypeLabel(type: CategoryField["type"]) {
  switch (type) {
    case "NUMBER":
      return "Number";

    case "CURRENCY":
      return "Currency";

    case "SELECT":
      return "Dropdown";

    case "DATE":
      return "Date";

    case "CHECKBOX":
      return "Checkbox";

    default:
      return "Text";
  }
}

function PreviewField({
  field,
}: {
  field: CategoryField;
}) {
  const baseClass =
    "mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700";

  switch (field.type) {
    case "TEXT":
      return (
        <input
          type="text"
          placeholder={field.placeholder || field.label}
          disabled
          className={baseClass}
        />
      );

    case "NUMBER":
      return (
        <input
          type="number"
          placeholder={field.placeholder || "0"}
          disabled
          className={baseClass}
        />
      );

    case "CURRENCY":
      return (
        <div className="relative mt-2">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
            ₹
          </span>

          <input
            type="number"
            placeholder={field.placeholder || "0.00"}
            disabled
            className={`${baseClass} pl-8`}
          />
        </div>
      );

    case "SELECT":
      return (
        <select disabled className={baseClass}>
          <option>
            {field.placeholder || `Select ${field.label}`}
          </option>

          {field.options?.map((option) => (
            <option key={option.id || option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );

    case "DATE":
      return (
        <input
          type="date"
          disabled
          className={baseClass}
        />
      );

    case "CHECKBOX":
      return (
        <label className="mt-3 flex items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            disabled
            className="h-4 w-4 rounded border-slate-300"
          />

          <span>{field.label}</span>
        </label>
      );

    default:
      return null;
  }
}

export default function CategoryPreview({
  category,
}: CategoryPreviewProps) {
  const fields = [...(category.fields || [])].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );

  return (
    <div className="space-y-6 p-6">
      {/* Category information */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-xl shadow-sm">
            {category.icon || "📁"}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-slate-900">
                {category.name}
              </h3>

              {category.isActive ? (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                  Active
                </span>
              ) : (
                <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  Inactive
                </span>
              )}
            </div>

            <p className="mt-1 text-sm text-slate-500">
              {category.description ||
                "No description provided."}
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Slug: {category.slug}
            </p>
          </div>
        </div>
      </div>

      {/* Fields heading */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Form Fields
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              These fields will be displayed when this category
              is used.
            </p>
          </div>

          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {fields.length}{" "}
            {fields.length === 1 ? "field" : "fields"}
          </span>
        </div>

        {fields.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
            <p className="text-sm font-medium text-slate-700">
              No fields configured
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Add fields to create the dynamic form for this
              category.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                {/* Field header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                      {getFieldIcon(field.type)}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-medium text-slate-400">
                          {index + 1}.
                        </span>

                        <p className="font-medium text-slate-900">
                          {field.label}
                        </p>

                        {field.isRequired && (
                          <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-medium text-red-600">
                            Required
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-xs text-slate-400">
                        {field.key}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600">
                    {getFieldTypeLabel(field.type)}
                  </span>
                </div>

                {/* Dynamic preview */}
                <div className="mt-4">
                  {field.type !== "CHECKBOX" && (
                    <label className="text-xs font-medium text-slate-600">
                      {field.label}
                    </label>
                  )}

                  <PreviewField field={field} />
                </div>

                {/* Options */}
                {field.type === "SELECT" &&
                  field.options &&
                  field.options.length > 0 && (
                    <div className="mt-4 rounded-lg bg-slate-50 p-3">
                      <p className="mb-2 text-xs font-medium text-slate-600">
                        Dropdown Options
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {field.options
                          .sort(
                            (a, b) =>
                              (a.sortOrder || 0) -
                              (b.sortOrder || 0)
                          )
                          .map((option) => (
                            <span
                              key={
                                option.id || option.value
                              }
                              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-600"
                            >
                              <Check
                                size={12}
                                className="text-slate-400"
                              />

                              {option.label}
                            </span>
                          ))}
                      </div>
                    </div>
                  )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}