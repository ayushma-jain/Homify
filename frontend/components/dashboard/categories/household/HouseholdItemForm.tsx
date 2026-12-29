"use client";

import { useState } from "react";
import { Loader2, Save } from "lucide-react";
import type { Category, CategoryField } from "@/lib/categories";

type HouseholdItemFormProps = {
  category: Category;

  item?: HouseholdItem | null;

  onSave: (data: {
    name: string;
    categoryId: string;
    values: Record<string, unknown>;
  }) => Promise<void>;

  onCancel: () => void;
};

export type HouseholdItem = {
  id: string;
  name: string;
  categoryId: string;
  values: Record<string, unknown>;
};

export default function HouseholdItemForm({
  category,
  item,
  onSave,
  onCancel,
}: HouseholdItemFormProps) {
  const isEdit = Boolean(item);

  const [itemName, setItemName] = useState(item?.name ?? "");

  const [formValues, setFormValues] = useState<
    Record<string, unknown>
  >(item?.values ?? {});

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function handleFieldChange(
    field: CategoryField,
    value: unknown,
  ) {
    setFormValues((previous) => ({
      ...previous,
      [field.key]: value,
    }));
  }
console.log(category.isRecurring );
  function validate() {
    if (!itemName.trim()) {
      return "Item name is required.";
    }

    for (const field of category.fields) {
      if (!field.isRequired) {
        continue;
      }

      const value = formValues[field.key];

      if (
        value === undefined ||
        value === null ||
        value === ""
      ) {
        return `${field.label} is required.`;
      }
    }

    return "";
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);
      setError("");

      await onSave({
        name: itemName.trim(),
        categoryId: category.id,
        values: formValues,
      });
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Failed to save item.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex min-h-full flex-col"
    >
      <div className="flex-1 space-y-6 p-6">
        {/* Error */}

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Category */}

        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="text-xl">{category.icon}</span>

            <div>
              <p className="text-sm font-medium text-slate-900">
                  {category.name}
              </p>

              <p className="text-xs text-slate-500">
                Household item
              </p>
            </div>
          </div>
        </div>

        {/* Item Name */}
{/* 
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Item Name
            <span className="ml-1 text-red-500">*</span>
          </label>

          <input
            type="text"
            value={itemName}
            onChange={(event) =>
              setItemName(event.target.value)
            }
            placeholder="e.g. Milk"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div> */}

        {/* Dynamic Fields */}

        {category.fields.length > 0 ? (
          <div className="space-y-5">
            {[...category.fields]
              .sort(
                (a, b) => a.sortOrder - b.sortOrder,
              )
              .map((field) => (
                <div key={field.id}>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    {field.label}

                    {field.isRequired && (
                      <span className="ml-1 text-red-500">
                        *
                      </span>
                    )}
                  </label>

                  {renderField(
                    field,
                    formValues[field.key],
                    (value) =>
                      handleFieldChange(field, value),
                  )}
                </div>
              ))}
              {category.isRecurring ? (<div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Recurring Frequency
                      <span className="ml-1 text-red-500">
                        *
                      </span>
                   
                  </label>

                  <select value="" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500">
                    <option>Select Frequency</option>
                     <option>Daily</option>
                     <option>Monthly</option>
                     <option>Weekly</option>
                  </select>
                </div>) : (<div></div>)}
          </div>

        ) : (
          <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm text-slate-500">
            No additional fields configured for this
            category.
          </div>
        )}
      </div>

      {/* Footer */}

      <div className="sticky bottom-0 border-t border-slate-200 bg-white p-4">
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}

            {isEdit ? "Update Item" : "Save Item"}
          </button>
        </div>
      </div>
    </form>
  );
}

/* ======================================================
   DYNAMIC FIELD RENDERER
====================================================== */

function renderField(
  field: CategoryField,
  value: unknown,
  onChange: (value: unknown) => void,
) {
  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  switch (field.type) {
    case "TEXT":
      return (
        <input
          type="text"
          value={String(value ?? "")}
          placeholder={field.placeholder ?? ""}
          onChange={(event) =>
            onChange(event.target.value)
          }
          className={inputClass}
        />
      );

    case "NUMBER":
      return (
        <input
          type="number"
          value={
            value === undefined
              ? ""
              : String(value)
          }
          placeholder={field.placeholder ?? ""}
          onChange={(event) =>
            onChange(
              event.target.value === ""
                ? ""
                : Number(event.target.value),
            )
          }
          className={inputClass}
        />
      );

    case "CURRENCY":
      return (
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
            ₹
          </span>

          <input
            type="number"
            value={
              value === undefined
                ? ""
                : String(value)
            }
            placeholder={field.placeholder ?? "0"}
            onChange={(event) =>
              onChange(
                event.target.value === ""
                  ? ""
                  : Number(event.target.value),
              )
            }
            className={`${inputClass} pl-8`}
          />
        </div>
      );

    case "DATE":
      return (
        <input
          type="date"
          value={String(value ?? "")}
          onChange={(event) =>
            onChange(event.target.value)
          }
          className={inputClass}
        />
      );

    case "SELECT":
      return (
        <select
          value={String(value ?? "")}
          onChange={(event) =>
            onChange(event.target.value)
          }
          className={inputClass}
        >
          <option value="">
            Select {field.label}
          </option>

          {field.options?.map((option) => (
            <option
              key={option.id ?? option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>
      );

    case "CHECKBOX":
      return (
        <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(event) =>
              onChange(event.target.checked)
            }
            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />

          <span className="text-sm text-slate-700">
            {field.placeholder ||
              `Enable ${field.label}`}
          </span>
        </label>
      );

    default:
      return (
        <input
          type="text"
          value={String(value ?? "")}
          placeholder={field.placeholder ?? ""}
          onChange={(event) =>
            onChange(event.target.value)
          }
          className={inputClass}
        />
      );
  }
}