"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  GripVertical,
  Plus,
  Trash2,
  X,
} from "lucide-react";

import type {
  Category,
  CategoryFieldType,
} from "@/lib/categories";

type CategoryFormProps = {
  category: Category | null;

  onSave: (data: {
    name: string;
    slug: string;
    description?: string;
    recurring?: boolean;
    icon?: string;
    isActive?: boolean;
    fields: CategoryFormField[];
  }) => Promise<void>;

  onCancel: () => void;
};

export type CategoryFormField = {
  id?: string;

  label: string;
  key: string;
  type: CategoryFieldType;

  placeholder?: string;

  isRequired: boolean;
  sortOrder: number;

  options?: CategoryFormOption[];
};

export type CategoryFormOption = {
  id?: string;
  label: string;
  value: string;
  sortOrder?: number;
};

const FIELD_TYPES: {
  value: CategoryFieldType;
  label: string;
  description: string;
}[] = [
  {
    value: "TEXT",
    label: "Text",
    description: "Short text value",
  },
  {
    value: "NUMBER",
    label: "Number",
    description: "Numeric value",
  },
  {
    value: "CURRENCY",
    label: "Currency",
    description: "Amount or price",
  },
  {
    value: "SELECT",
    label: "Dropdown",
    description: "Select one option",
  },
  {
    value: "DATE",
    label: "Date",
    description: "Date value",
  },
  {
    value: "CHECKBOX",
    label: "Checkbox",
    description: "Yes / No value",
  },
];

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function createKey(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function createEmptyField(index: number): CategoryFormField {
  return {
    label: "",
    key: "",
    type: "TEXT",
    placeholder: "",
    isRequired: false,
    sortOrder: index,
    options: [],
  };
}

export default function CategoryForm({
  category,
  onSave,
  onCancel,
}: CategoryFormProps) {
  const isEdit = Boolean(category);

  // --------------------------------------------------
  // CATEGORY STATE
  // --------------------------------------------------

  const [name, setName] = useState(category?.name ?? "");

  const [slug, setSlug] = useState(category?.slug ?? "");

  const [description, setDescription] = useState(
    category?.description ?? "",
  );

  const [icon, setIcon] = useState(category?.icon ?? "");

  const [recurring, setRecurring] = useState(category?.recurring ?? "");

  const [isActive, setIsActive] = useState(
    category?.isActive ?? true,
  );

  // --------------------------------------------------
  // FIELD STATE
  // --------------------------------------------------

  const [fields, setFields] = useState<CategoryFormField[]>(
    (category?.fields ?? [])
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((field) => ({
        id: field.id,
        label: field.label,
        key: field.key,
        type: field.type,
        placeholder: field.placeholder ?? "",
        isRequired: field.isRequired,
        sortOrder: field.sortOrder,
        options:
          field.options?.map((option) => ({
            id: option.id,
            label: option.label,
            value: option.value,
            sortOrder: option.sortOrder,
          })) ?? [],
      })),
  );

  const [slugChangedManually, setSlugChangedManually] =
    useState(isEdit);

  const [openFieldIndex, setOpenFieldIndex] =
    useState<number | null>(null);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  // ==================================================
  // CATEGORY
  // ==================================================

  function handleNameChange(value: string) {
    setName(value);

    if (!slugChangedManually) {
      setSlug(createSlug(value));
    }
  }

  // ==================================================
  // FIELDS
  // ==================================================

  function addField() {
    const newIndex = fields.length;

    const newField = createEmptyField(newIndex);

    setFields((current) => [
      ...current,
      newField,
    ]);

    setOpenFieldIndex(newIndex);
  }

  function updateField(
    index: number,
    updates: Partial<CategoryFormField>,
  ) {
    setFields((current) =>
      current.map((field, fieldIndex) =>
        fieldIndex === index
          ? {
              ...field,
              ...updates,
            }
          : field,
      ),
    );
  }

  function removeField(index: number) {
    setFields((current) =>
      current
        .filter((_, fieldIndex) => fieldIndex !== index)
        .map((field, fieldIndex) => ({
          ...field,
          sortOrder: fieldIndex,
        })),
    );

    setOpenFieldIndex(null);
  }

  function moveField(
    index: number,
    direction: "up" | "down",
  ) {
    const newIndex =
      direction === "up"
        ? index - 1
        : index + 1;

    if (
      newIndex < 0 ||
      newIndex >= fields.length
    ) {
      return;
    }

    setFields((current) => {
      const updated = [...current];

      [updated[index], updated[newIndex]] = [
        updated[newIndex],
        updated[index],
      ];

      return updated.map((field, fieldIndex) => ({
        ...field,
        sortOrder: fieldIndex,
      }));
    });

    setOpenFieldIndex(newIndex);
  }

  function handleFieldLabelChange(
    index: number,
    value: string,
  ) {
    const field = fields[index];

    const oldGeneratedKey = createKey(
      field.label,
    );

    const updates: Partial<CategoryFormField> = {
      label: value,
    };

    if (
      !field.key ||
      field.key === oldGeneratedKey
    ) {
      updates.key = createKey(value);
    }

    updateField(index, updates);
  }

  // ==================================================
  // OPTIONS
  // ==================================================

  function addOption(fieldIndex: number) {
    const field = fields[fieldIndex];

    const options = [
      ...(field.options ?? []),
      {
        label: "",
        value: "",
        sortOrder: field.options?.length ?? 0,
      },
    ];

    updateField(fieldIndex, {
      options,
    });
  }

  function updateOption(
    fieldIndex: number,
    optionIndex: number,
    label: string,
  ) {
    const field = fields[fieldIndex];

    const options = [
      ...(field.options ?? []),
    ];

    const existingOption =
      options[optionIndex];

    options[optionIndex] = {
      ...existingOption,
      label,
      value: createKey(label),
    };

    updateField(fieldIndex, {
      options,
    });
  }

  function removeOption(
    fieldIndex: number,
    optionIndex: number,
  ) {
    const field = fields[fieldIndex];

    const options = (field.options ?? [])
      .filter(
        (_, index) =>
          index !== optionIndex,
      )
      .map((option, index) => ({
        ...option,
        sortOrder: index,
      }));

    updateField(fieldIndex, {
      options,
    });
  }

  // ==================================================
  // VALIDATION
  // ==================================================

  function validate() {
    if (!name.trim()) {
      return "Category name is required.";
    }

    if (!slug.trim()) {
      return "Category slug is required.";
    }

    const keys = new Set<string>();

    for (
      let index = 0;
      index < fields.length;
      index++
    ) {
      const field = fields[index];

      if (!field.label.trim()) {
        return `Field ${index + 1}: label is required.`;
      }

      if (!field.key.trim()) {
        return `Field ${index + 1}: key is required.`;
      }

      if (keys.has(field.key.trim())) {
        return `Field "${field.label}": field key must be unique.`;
      }

      keys.add(field.key.trim());

      if (
        field.type === "SELECT" &&
        (!field.options ||
          field.options.length === 0)
      ) {
        return `Field "${field.label}": add at least one dropdown option.`;
      }

      if (field.type === "SELECT") {
        const invalidOption =
          field.options?.some(
            (option) =>
              !option.label.trim(),
          );

        if (invalidOption) {
          return `Field "${field.label}": all options need a label.`;
        }
      }
    }

    return "";
  }

  // ==================================================
  // SUBMIT
  // ==================================================

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (saving) {
      return;
    }

    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);
      setError("");

      const payload = {
        name: name.trim(),

        slug: slug.trim(),

        description:
          description.trim() || undefined,

        icon:
          icon.trim() || undefined,

        isActive,
        recurring,

        fields: fields.map(
          (field, index) => ({
            // IMPORTANT:
            // Keep existing ID during edit.
            ...(field.id
              ? { id: field.id }
              : {}),

            label: field.label.trim(),

            key: field.key.trim(),

            type: field.type,

            placeholder:
              field.placeholder?.trim() ||
              undefined,

            isRequired:
              field.isRequired,

            sortOrder: index,

            options:
              field.type === "SELECT"
                ? (field.options ?? []).map(
                    (
                      option,
                      optionIndex,
                    ) => ({
                      ...(option.id
                        ? {
                            id: option.id,
                          }
                        : {}),

                      label:
                        option.label.trim(),

                      value:
                        option.value ||
                        createKey(
                          option.label,
                        ),

                      sortOrder:
                        optionIndex,
                    }),
                  )
                : [],
          }),
        ),
      };

      console.log(
        isEdit
          ? "UPDATING CATEGORY:"
          : "CREATING CATEGORY:",
        payload,
      );

      // await onSave(payload);
    } catch (err) {
      console.error(
        "Category save error:",
        err,
      );

      setError(
        err instanceof Error
          ? err.message
          : "Failed to save category.",
      );
    } finally {
      setSaving(false);
    }
  }

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <form
      onSubmit={handleSubmit}
      className="flex min-h-full flex-col"
    >
      <div className="flex-1 space-y-7 p-6">
        {/* ERROR */}

        {error && (
          <div className="flex items-start justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <span>{error}</span>

            <button
              type="button"
              onClick={() => setError("")}
              className="ml-4 rounded p-1 hover:bg-red-100"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* CATEGORY INFORMATION */}

        <section>
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-900">
              Category Information
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Basic information about this
              category.
            </p>
          </div>

          <div className="space-y-4">
            {/* NAME */}

            <div>
              <label
                htmlFor="category-name"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Name{" "}
                <span className="text-red-500">
                  *
                </span>
              </label>

              <input
                id="category-name"
                type="text"
                value={name}
                onChange={(event) =>
                  handleNameChange(
                    event.target.value,
                  )
                }
                placeholder="e.g. Groceries"
                disabled={saving}
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100 disabled:bg-slate-50"
              />
            </div>

            {/* SLUG */}

            <div>
              <label
                htmlFor="category-slug"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Slug{" "}
                <span className="text-red-500">
                  *
                </span>
              </label>

              <input
                id="category-slug"
                type="text"
                value={slug}
                onChange={(event) => {
                  setSlug(
                    event.target.value,
                  );
                  setSlugChangedManually(
                    true,
                  );
                }}
                placeholder="groceries"
                disabled={saving}
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100 disabled:bg-slate-50"
              />
            </div>

            {/* DESCRIPTION */}

            <div>
              <label
                htmlFor="category-description"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Description
              </label>

              <textarea
                id="category-description"
                value={description}
                onChange={(event) =>
                  setDescription(
                    event.target.value,
                  )
                }
                rows={3}
                disabled={saving}
                placeholder="e.g. Daily household grocery items"
                className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100 disabled:bg-slate-50"
              />
            </div>
            

            {/* ICON + STATUS */}

            <div className="grid grid-cols-[1fr_auto] gap-4">
              <div>
                <label
                  htmlFor="category-icon"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Icon
                </label>

                <input
                  id="category-icon"
                  type="text"
                  value={icon}
                  onChange={(event) =>
                    setIcon(
                      event.target.value,
                    )
                  }
                  placeholder="🛒"
                  maxLength={10}
                  disabled={saving}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100 disabled:bg-slate-50"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Status
                </label>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    setIsActive(
                      (value) => !value,
                    )
                  }
                  className={`flex h-[42px] items-center gap-2 rounded-lg border px-3 text-sm font-medium transition disabled:opacity-50 ${
                    isActive
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-slate-50 text-slate-500"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive
                        ? "bg-emerald-500"
                        : "bg-slate-400"
                    }`}
                  />

                  {isActive
                    ? "Active"
                    : "Inactive"}
                </button>
              </div>
            </div>
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
              <input
                type="checkbox"
                // checked={recurring}
                onChange={(event) => setRecurring(event.target.checked)}
                className="h-4 w-4 rounded border-slate-300"
              />

              <div>
                <p className="text-xs font-medium text-slate-700">
                  Is Recurring
                </p>

                <p className="mt-0.5 text-[11px] text-slate-400">
                  User must provide this value.
                </p>
              </div>
            </label>
                        
        
          </div>
        </section>

        <div className="border-t border-slate-200" />

        {/* DYNAMIC FIELDS */}

        <section>
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Dynamic Form Fields
              </h3>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Define the information users
                should enter for this
                category.
              </p>
            </div>

            <button
              type="button"
              onClick={addField}
              disabled={saving}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
            >
              <Plus size={15} />
              Add Field
            </button>
          </div>

          {/* EMPTY */}

          {fields.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
              <p className="text-sm font-medium text-slate-700">
                No fields added
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Add fields such as quantity,
                price, date, supplier, or
                frequency.
              </p>

              <button
                type="button"
                onClick={addField}
                disabled={saving}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                <Plus size={14} />
                Add First Field
              </button>
            </div>
          )}

          {/* FIELDS */}

          <div className="space-y-3">
            {fields.map(
              (field, index) => {
                const isOpen =
                  openFieldIndex ===
                  index;

                return (
                  <div
                    key={
                      field.id ??
                      `new-${index}`
                    }
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                  >
                    {/* SUMMARY */}

                    <div className="flex items-center gap-2 px-3 py-3">
                      <GripVertical
                        size={16}
                        className="shrink-0 text-slate-300"
                      />

                      <button
                        type="button"
                        disabled={saving}
                        onClick={() =>
                          setOpenFieldIndex(
                            isOpen
                              ? null
                              : index,
                          )
                        }
                        className="min-w-0 flex-1 text-left"
                      >
                        <div className="flex items-center gap-2">
                          <p className="truncate text-sm font-medium text-slate-800">
                            {field.label ||
                              "New Field"}
                          </p>

                          {field.isRequired && (
                            <span className="shrink-0 rounded-full bg-red-50 px-1.5 py-0.5 text-[9px] font-semibold text-red-600">
                              Required
                            </span>
                          )}
                        </div>

                        <p className="mt-0.5 text-xs text-slate-400">
                          {getFieldTypeLabel(
                            field.type,
                          )}

                          {field.key
                            ? ` • ${field.key}`
                            : ""}
                        </p>
                      </button>

                      {/* MOVE */}

                      <div className="hidden items-center sm:flex">
                        <button
                          type="button"
                          disabled={
                            saving ||
                            index === 0
                          }
                          onClick={() =>
                            moveField(
                              index,
                              "up",
                            )
                          }
                          className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ChevronUp
                            size={15}
                          />
                        </button>

                        <button
                          type="button"
                          disabled={
                            saving ||
                            index ===
                              fields.length -
                                1
                          }
                          onClick={() =>
                            moveField(
                              index,
                              "down",
                            )
                          }
                          className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ChevronDown
                            size={15}
                          />
                        </button>
                      </div>

                      {/* DELETE */}

                      <button
                        type="button"
                        disabled={saving}
                        onClick={() =>
                          removeField(
                            index,
                          )
                        }
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                      >
                        <Trash2
                          size={15}
                        />
                      </button>

                      {/* EXPAND */}

                      <button
                        type="button"
                        disabled={saving}
                        onClick={() =>
                          setOpenFieldIndex(
                            isOpen
                              ? null
                              : index,
                          )
                        }
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      >
                        {isOpen ? (
                          <ChevronUp
                            size={16}
                          />
                        ) : (
                          <ChevronDown
                            size={16}
                          />
                        )}
                      </button>
                    </div>

                    {/* EDITOR */}

                    {isOpen && (
                      <div className="border-t border-slate-200 bg-slate-50/70 p-4">
                        <div className="space-y-4">
                          {/* LABEL */}

                          <div>
                            <label className="mb-1.5 block text-xs font-medium text-slate-700">
                              Field Label
                              <span className="ml-1 text-red-500">
                                *
                              </span>
                            </label>

                            <input
                              value={
                                field.label
                              }
                              onChange={(
                                event,
                              ) =>
                                handleFieldLabelChange(
                                  index,
                                  event
                                    .target
                                    .value,
                                )
                              }
                              disabled={
                                saving
                              }
                              placeholder="e.g. Quantity"
                              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 disabled:bg-slate-50"
                            />
                          </div>

                          {/* KEY */}

                          <div>
                            <label className="mb-1.5 block text-xs font-medium text-slate-700">
                              Field Key
                              <span className="ml-1 text-red-500">
                                *
                              </span>
                            </label>

                            <input
                              value={
                                field.key
                              }
                              onChange={(
                                event,
                              ) =>
                                updateField(
                                  index,
                                  {
                                    key: event
                                      .target
                                      .value,
                                  },
                                )
                              }
                              disabled={
                                saving
                              }
                              placeholder="quantity"
                              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 disabled:bg-slate-50"
                            />

                            <p className="mt-1 text-[11px] text-slate-400">
                              Used internally to
                              store the value.
                            </p>
                          </div>

                          {/* TYPE */}

                          <div>
                            <label className="mb-1.5 block text-xs font-medium text-slate-700">
                              Field Type
                            </label>

                            <select
                              value={
                                field.type
                              }
                              onChange={(
                                event,
                              ) => {
                                const type =
                                  event
                                    .target
                                    .value as CategoryFieldType;

                                updateField(
                                  index,
                                  {
                                    type,
                                    options:
                                      type ===
                                      "SELECT"
                                        ? field.options ??
                                          []
                                        : [],
                                  },
                                );
                              }}
                              disabled={
                                saving
                              }
                              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 disabled:bg-slate-50"
                            >
                              {FIELD_TYPES.map(
                                (
                                  type,
                                ) => (
                                  <option
                                    key={
                                      type.value
                                    }
                                    value={
                                      type.value
                                    }
                                  >
                                    {
                                      type.label
                                    }{" "}
                                    —{" "}
                                    {
                                      type.description
                                    }
                                  </option>
                                ),
                              )}
                            </select>
                          </div>

                          {/* PLACEHOLDER */}

                          {field.type !==
                            "CHECKBOX" && (
                            <div>
                              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                                Placeholder
                              </label>

                              <input
                                value={
                                  field.placeholder ??
                                  ""
                                }
                                onChange={(
                                  event,
                                ) =>
                                  updateField(
                                    index,
                                    {
                                      placeholder:
                                        event
                                          .target
                                          .value,
                                    },
                                  )
                                }
                                disabled={
                                  saving
                                }
                                placeholder="e.g. Enter quantity"
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 disabled:bg-slate-50"
                              />
                            </div>
                          )}

                          {/* REQUIRED */}

                          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
                            <input
                              type="checkbox"
                              checked={
                                field.isRequired
                              }
                              disabled={
                                saving
                              }
                              onChange={(
                                event,
                              ) =>
                                updateField(
                                  index,
                                  {
                                    isRequired:
                                      event
                                        .target
                                        .checked,
                                  },
                                )
                              }
                              className="h-4 w-4 rounded border-slate-300"
                            />

                            <div>
                              <p className="text-xs font-medium text-slate-700">
                                Required field
                              </p>

                              <p className="mt-0.5 text-[11px] text-slate-400">
                                User must provide
                                this value.
                              </p>
                            </div>
                          </label>

                          {/* OPTIONS */}

                          {field.type ===
                            "SELECT" && (
                            <div className="rounded-lg border border-slate-200 bg-white p-3">
                              <div className="mb-3 flex items-center justify-between">
                                <div>
                                  <p className="text-xs font-semibold text-slate-700">
                                    Dropdown
                                    Options
                                  </p>

                                  <p className="mt-0.5 text-[11px] text-slate-400">
                                    Define the
                                    values users
                                    can select.
                                  </p>
                                </div>

                                <button
                                  type="button"
                                  disabled={
                                    saving
                                  }
                                  onClick={() =>
                                    addOption(
                                      index,
                                    )
                                  }
                                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 px-2 py-1.5 text-[11px] font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                                >
                                  <Plus
                                    size={13}
                                  />
                                  Add
                                </button>
                              </div>

                              {(!field.options ||
                                field
                                  .options
                                  .length ===
                                  0) && (
                                <p className="rounded-lg bg-slate-50 px-3 py-3 text-center text-xs text-slate-400">
                                  No options
                                  added.
                                </p>
                              )}

                              <div className="space-y-2">
                                {field.options?.map(
                                  (
                                    option,
                                    optionIndex,
                                  ) => (
                                    <div
                                      key={
                                        option.id ??
                                        `${index}-${optionIndex}`
                                      }
                                      className="flex items-center gap-2"
                                    >
                                      <input
                                        value={
                                          option.label
                                        }
                                        onChange={(
                                          event,
                                        ) =>
                                          updateOption(
                                            index,
                                            optionIndex,
                                            event
                                              .target
                                              .value,
                                          )
                                        }
                                        disabled={
                                          saving
                                        }
                                        placeholder={`Option ${
                                          optionIndex +
                                          1
                                        }`}
                                        className="min-w-0 flex-1 rounded-md border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-500"
                                      />

                                      <button
                                        type="button"
                                        disabled={
                                          saving
                                        }
                                        onClick={() =>
                                          removeOption(
                                            index,
                                            optionIndex,
                                          )
                                        }
                                        className="rounded-md p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                                      >
                                        <X
                                          size={
                                            14
                                          }
                                        />
                                      </button>
                                    </div>
                                  ),
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              },
            )}
          </div>
        </section>
      </div>

      {/* FOOTER */}

      <div className="sticky bottom-0 border-t border-slate-200 bg-white p-4">
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving
              ? "Saving..."
              : isEdit
                ? "Save Changes"
                : "Create Category"}
          </button>
        </div>
      </div>
    </form>
  );
}

function getFieldTypeLabel(
  type: CategoryFieldType,
) {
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

