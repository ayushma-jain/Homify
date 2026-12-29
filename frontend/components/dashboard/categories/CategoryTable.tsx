"use client";

import { useMemo, useState } from "react";
import {
  Eye,
  Pencil,
  Search,
  Trash2,
  Tag,
} from "lucide-react";
import { Category } from "@/lib/categories";



type CategoryTableProps = {
  categories: Category[];
  loading: boolean;
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
  onPreview: (category: Category) => void;
};

export default function CategoryTable({
  categories,
  loading,
  onEdit,
  onDelete,
  onPreview,
}: CategoryTableProps) {
  const [search, setSearch] = useState("");

  const filteredCategories = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) {
      return categories;
    }

    return categories.filter((category) => {
      return (
        category.name.toLowerCase().includes(value) ||
        category.description?.toLowerCase().includes(value) ||
        category.slug.toLowerCase().includes(value)
      );
    });
  }, [categories, search]);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Search */}
      <div className="border-b border-slate-200 p-4">
        <div className="relative max-w-md">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search categories..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
          />
        </div>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="p-10 text-center text-sm text-slate-500">
          Loading categories...
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
            <Tag size={22} className="text-slate-500" />
          </div>

          <h3 className="text-sm font-semibold text-slate-900">
            {search
              ? "No categories found"
              : "No categories yet"}
          </h3>

          <p className="mt-1 max-w-sm text-sm text-slate-500">
            {search
              ? "Try a different search term."
              : "Create your first category to start building dynamic forms."}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Name
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Description
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Fields
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Status
                </th>

                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredCategories.map((category) => (
                <tr
                  key={category.id}
                  className="transition hover:bg-slate-50"
                >
                  {/* Name */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-lg">
                        {category.icon || "📁"}
                      </div>

                      <div>
                        <p className="font-medium text-slate-900">
                          {category.name}
                        </p>

                        <p className="mt-0.5 text-xs text-slate-400">
                          {category.slug}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Description */}
                  <td className="max-w-[300px] px-5 py-4">
                    <p className="truncate text-sm text-slate-600">
                      {category.description || "—"}
                    </p>
                  </td>

                  {/* Fields */}
                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                      {category.fields?.length || 0}{" "}
                      {category.fields?.length === 1
                        ? "field"
                        : "fields"}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    {category.isActive ? (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500">
                        <span className="h-2 w-2 rounded-full bg-slate-400" />
                        Inactive
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onPreview(category)}
                        title="Preview"
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onEdit(category)}
                        title="Edit"
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(category)}
                        title="Delete"
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Result count */}
      {!loading && filteredCategories.length > 0 && (
        <div className="border-t border-slate-200 px-5 py-3">
          <p className="text-xs text-slate-500">
            Showing {filteredCategories.length} of{" "}
            {categories.length} categories
          </p>
        </div>
      )}
    </div>
  );
}