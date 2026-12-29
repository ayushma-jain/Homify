"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  ChevronRight,
  Loader2,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import {
  getCategories,
  type Category,
} from "@/lib/categories";


import HouseholdItemForm, {
  type HouseholdItem,
} from "@/components/dashboard/categories/household/HouseholdItemForm";

import {
  getHouseholdItems,
  createHouseholdItem,
  updateHouseholdItem,
  deleteHouseholdItem,
} from "@/lib/household";
import ReusableDrawer from "@/components/ui/ReusableDrawer";

type DrawerMode = "create" | "edit" | null;

export default function HouseholdPage() {
  const [categories, setCategories] = useState<Category[]>(
    [],
  );

  const [items, setItems] = useState<HouseholdItem[]>(
    [],
  );

  const [selectedCategoryId, setSelectedCategoryId] =
    useState<string | null>(null);

  const [selectedItem, setSelectedItem] =
    useState<HouseholdItem | null>(null);

  const [drawerMode, setDrawerMode] =
    useState<DrawerMode>(null);

  const [loading, setLoading] = useState(true);
  const [itemsLoading, setItemsLoading] =
    useState(false);

  const [error, setError] = useState("");

  const selectedCategory = useMemo(() => {
    return categories.find(
      (category) =>
        category.id === selectedCategoryId,
    );
  }, [categories, selectedCategoryId]);

  const categoryItems = useMemo(() => {
    if (!selectedCategoryId) {
      return [];
    }

    return items.filter(
      (item) =>
        item.categoryId === selectedCategoryId,
    );
  }, [items, selectedCategoryId]);

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (!selectedCategoryId) {
      return;
    }

    loadItems(selectedCategoryId);
  }, [selectedCategoryId]);

  async function loadCategories() {
    try {
      setLoading(true);
      setError("");

      const data = await getCategories();

      setCategories(data);

      if (data.length > 0) {
        setSelectedCategoryId(data[0].id);
      }
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load categories.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function loadItems(categoryId: string) {
    try {
      setItemsLoading(true);
      setError("");

      const data =
        await getHouseholdItems(categoryId);

      setItems(data);
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load household items.",
      );
    } finally {
      setItemsLoading(false);
    }
  }

  function handleCategoryChange(category: Category) {
    setSelectedCategoryId(category.id);
    closeDrawer();
    setError("");
  }

  function handleAddItem() {
    if (!selectedCategory) {
      return;
    }

    setSelectedItem(null);
    setDrawerMode("create");
    setError("");
  }

  function handleEditItem(item: HouseholdItem) {
    setSelectedItem(item);
    setDrawerMode("edit");
    setError("");
  }

  function closeDrawer() {
    setDrawerMode(null);
    setSelectedItem(null);
  }

  async function handleSaveItem(data: {
    name: string;
    categoryId: string;
    values: Record<string, unknown>;
  }) {
    try {
      setError("");

      /*
       * CREATE
       */
      if (drawerMode === "create") {
        const newItem =
          await createHouseholdItem(data);

        setItems((previous) => [
          newItem,
          ...previous,
        ]);

        closeDrawer();

        return;
      }

      /*
       * UPDATE
       */
      if (
        drawerMode === "edit" &&
        selectedItem
      ) {
        const updatedItem =
          await updateHouseholdItem(
            selectedItem.id,
            data,
          );

        setItems((previous) =>
          previous.map((item) =>
            item.id === updatedItem.id
              ? updatedItem
              : item,
          ),
        );

        closeDrawer();
      }
    } catch (err) {
      console.error(err);

      throw err;
    }
  }

  async function handleDeleteItem(
    item: HouseholdItem,
  ) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.name}"?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteHouseholdItem(item.id);

      setItems((previous) =>
        previous.filter(
          (current) =>
            current.id !== item.id,
        ),
      );
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete household item.",
      );
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-80px)] items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading categories...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-px)] bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* HEADER */}

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">
            Household
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage the things you want to track at
            home.
          </p>
        </div>

        {/* ERROR */}

        {error && (
          <div className="mb-5 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <span>{error}</span>

            <button
              type="button"
              onClick={() => setError("")}
              className="ml-4 rounded p-1 hover:bg-red-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* MAIN */}

        <div className="grid min-h-[600px] grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[250px_minmax(0,1fr)]">
          {/* CATEGORIES */}

          <aside className="border-b border-slate-200 bg-slate-50 lg:border-b-0 lg:border-r">
            <div className="border-b border-slate-200 px-5 py-4">
              <h2 className="text-sm font-semibold text-slate-900">
                Categories
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Select a category
              </p>
            </div>

            <div className="p-3">
              <div className="space-y-1">
                {categories.map((category) => {
                  const isSelected =
                    category.id ===
                    selectedCategoryId;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() =>
                        handleCategoryChange(
                          category,
                        )
                      }
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm transition ${
                        isSelected
                          ? "bg-indigo-600 font-medium text-white shadow-sm"
                          : "text-slate-700 hover:bg-white hover:text-slate-900"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="text-base">
                          {category.icon || "•"}
                        </span>

                        <span className="truncate">
                          {category.name}
                        </span>
                      </span>

                      <ChevronRight
                        className={`h-4 w-4 shrink-0 ${
                          isSelected
                            ? "text-white"
                            : "text-slate-400"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* ITEMS */}

          <section className="min-w-0">
            {!selectedCategory ? (
              <div className="flex min-h-[500px] items-center justify-center">
                <p className="text-sm text-slate-500">
                  Select a category.
                </p>
              </div>
            ) : (
              <>
                {/* HEADER */}

                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-5 sm:px-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl">
                        {selectedCategory.icon ||
                          "•"}
                      </span>

                      <h2 className="text-lg font-semibold text-slate-900">
                        {selectedCategory.name}
                      </h2>
                    </div>

                    {selectedCategory.description && (
                      <p className="mt-1 text-sm text-slate-500">
                        {
                          selectedCategory.description
                        }
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
                  >
                    <Plus className="h-4 w-4" />
                    Add Item
                  </button>
                </div>

                {/* TABLE */}

                <div className="px-5 py-6 sm:px-6">
                  <div className="overflow-hidden rounded-lg border border-slate-200">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Item
                          </th>

                          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Details
                          </th>

                          <th className="w-[120px] px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Action
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-200">
                        {itemsLoading ? (
                          <tr>
                            <td
                              colSpan={3}
                              className="px-4 py-10 text-center"
                            >
                              <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Loading items...
                              </div>
                            </td>
                          </tr>
                        ) : categoryItems.length ===
                          0 ? (
                          <tr>
                            <td
                              colSpan={3}
                              className="px-4 py-10 text-center text-sm text-slate-500"
                            >
                              No items added yet.
                            </td>
                          </tr>
                        ) : (
                          categoryItems.map(
                            (item) => (
                              <tr
                                key={item.id}
                                className="transition hover:bg-slate-50"
                              >
                                <td className="px-4 py-4">
                                  <span className="text-sm font-medium text-slate-900">
                                    {item.name}
                                  </span>
                                </td>

                                <td className="px-4 py-4">
                                  <div className="flex flex-wrap gap-2">
                                    {selectedCategory.fields
                                      .filter(
                                        (
                                          field,
                                        ) =>
                                          item
                                            .values[
                                            field
                                              .key
                                          ] !==
                                            undefined &&
                                          item
                                            .values[
                                            field
                                              .key
                                          ] !==
                                            "",
                                      )
                                      .slice(0, 4)
                                      .map(
                                        (
                                          field,
                                        ) => (
                                          <span
                                            key={
                                              field.id
                                            }
                                            className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600"
                                          >
                                            {
                                              field.label
                                            }

                                            :{" "}
                                            {String(
                                              item
                                                .values[
                                                field
                                                  .key
                                              ],
                                            )}
                                          </span>
                                        ),
                                      )}
                                  </div>
                                </td>

                                <td className="px-4 py-4">
                                  <div className="flex justify-end gap-1">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleEditItem(
                                          item,
                                        )
                                      }
                                      className="rounded-md p-2 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
                                      title="Edit"
                                    >
                                      <Pencil className="h-4 w-4" />
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleDeleteItem(
                                          item,
                                        )
                                      }
                                      className="rounded-md p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                                      title="Delete"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ),
                          )
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </section>
        </div>
      </div>

      {/* ==================================================
          HOUSEHOLD DRAWER
      ================================================== */}

      {selectedCategory && (
        <ReusableDrawer
          open={drawerMode !== null}
          onClose={closeDrawer}
          title={
            drawerMode === "create"
              ? `Add ${selectedCategory.name} Item`
              : `Edit ${selectedItem?.name ?? "Item"}`
          }
          // description={
          //   drawerMode === "create"
          //     ? `Add a new item to ${selectedCategory.name}.`
          //     : `Update the details for this household item.`
          // }
          width="450px"
        >
          <HouseholdItemForm
            category={selectedCategory}
            item={selectedItem}
            onSave={handleSaveItem}
            onCancel={closeDrawer}
          />
        </ReusableDrawer>
      )}
    </div>
  );
}