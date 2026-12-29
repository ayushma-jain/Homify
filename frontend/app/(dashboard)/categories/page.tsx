"use client";

import CategoryTable from "@/components/dashboard/categories/CategoryTable";
import { Category, createCategory, deleteCategory, getCategories, updateCategory } from "@/lib/categories";
import { useEffect, useState } from "react";
import ReusableDrawer from "@/components/ui/ReusableDrawer";
import CategoryForm from "@/components/dashboard/categories/CategoryForm";



type DrawerMode = "create" | "edit" | "preview" | null;

type CategoryFieldPayload = {
  label: string;
  key: string;
  type:
    | "TEXT"
    | "NUMBER"
    | "CURRENCY"
    | "SELECT"
    | "DATE"
    | "CHECKBOX";
  placeholder?: string;
  isRequired: boolean;
  sortOrder: number;
  options?: {
    label: string;
    value: string;
    sortOrder?: number;
  }[];
};

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [drawerMode, setDrawerMode] =
    useState<DrawerMode>(null);

  const [selectedCategory, setSelectedCategory] =
    useState<Category | null>(null);

  // --------------------------------------------------
  // Load categories
  // --------------------------------------------------

  const loadCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getCategories(true);

      setCategories(data);
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to load categories."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // --------------------------------------------------
  // Drawer actions
  // --------------------------------------------------

  const handleAdd = () => {
    setSelectedCategory(null);
    setDrawerMode("create");
  };

  const handleEdit = (category: Category) => {
    setSelectedCategory(category);
    setDrawerMode("edit");
  };

  const handlePreview = (category: Category) => {
    setSelectedCategory(category);
    setDrawerMode("preview");
  };

  const closeDrawer = () => {
    setDrawerMode(null);
    setSelectedCategory(null);
  };

  // --------------------------------------------------
  // Delete
  // --------------------------------------------------

  const handleDelete = async (category: Category) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteCategory(category.id);

      setCategories((current) =>
        current.filter(
          (item) => item.id !== category.id
        )
      );
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to delete category."
      );
    }
  };

  // --------------------------------------------------
  // Save category
  // --------------------------------------------------

  const handleSaveCategory = async (data: {
    name: string;
    slug: string;
    description?: string;
    icon?: string;
    isActive?: boolean;
    recurring?: boolean;
    fields?: CategoryFieldPayload[];
  }) => {
    try {
      setError("");

      /*
       * CREATE
       */
      if (drawerMode === "create") {
        const newCategory = await createCategory({
          name: data.name,
          slug: data.slug,
          description: data.description,
          icon: data.icon,
          isActive: data.isActive,
          recurring:data.recurring,
          fields: data.fields,
        });

        setCategories((current) => [
          newCategory,
          ...current,
        ]);

        closeDrawer();

        return;
      }

      /*
       * UPDATE
       */
      if (
        drawerMode === "edit" &&
        selectedCategory
      ) {
        /*
         * Your current updateCategory API only updates
         * category information, not fields.
         *
         * So for now update the category itself.
         */
        const updatedCategory = await updateCategory(
          selectedCategory.id,
          {
            name: data.name,
            slug: data.slug,
            description: data.description,
            icon: data.icon,
            isActive: data.isActive,
            recurring:data.recurring,
            fields: data.fields,
          }
        );

        setCategories((current) =>
          current.map((category) =>
            category.id === updatedCategory.id
              ? {
                  ...updatedCategory,

                  /*
                   * Keep existing fields until we add
                   * separate field update APIs here.
                   */
                  fields: selectedCategory.fields,
                }
              : category
          )
        );

        closeDrawer();
      }
    } catch (error) {
      console.error(error);

      /*
       * IMPORTANT:
       * Throw the error back to CategoryForm so the
       * form can display it.
       */
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ================================================= */}
      {/* PAGE HEADER                                      */}
      {/* ================================================= */}

      <div className="border-b border-slate-200 bg-white">
        <div className="px-6 py-5 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Categories
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Manage categories and their dynamic form
                fields.
              </p>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <span className="text-lg leading-none">
                +
              </span>

              Add Category
            </button>
          </div>
        </div>
      </div>

      {/* ================================================= */}
      {/* CONTENT                                          */}
      {/* ================================================= */}

      <div className="p-6 lg:p-8">
        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <CategoryTable
          categories={categories}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onPreview={handlePreview}
        />
      </div>

      {/* ================================================= */}
      {/* DRAWER                                           */}
      {/* ================================================= */}

      {/* <ReusableDrawer
        open={drawerMode === "create" || drawerMode === "edit"}
        onClose={closeDrawer}
        title={
          drawerMode === "create"
            ? "Create Category"
            : "Edit Category"
        }
        width="450px"
      >
        <CategoryForm
          category={selectedCategory}
          onSave={handleSaveCategory}
          onCancel={closeDrawer}
        />
      </ReusableDrawer> */}
    </div>
  );
}