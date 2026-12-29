import { API_ENDPOINTS } from "@/lib/api";

export type CategoryFieldType =
  | "TEXT"
  | "NUMBER"
  | "CURRENCY"
  | "SELECT"
  | "DATE"
  | "CHECKBOX";

export type CategoryFieldOption = {
  id?: string;
  label: string;
  value: string;
  sortOrder?: number;
};

export type CategoryField = {
  id: string;
  label: string;
  key: string;
  type: CategoryFieldType;
  placeholder?: string | null;
  isRequired: boolean;
  sortOrder: number;
  isActive: boolean;
  options: CategoryFieldOption[];
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  isActive: boolean;
  recurring:boolean;
  fields: CategoryField[];
  createdAt: string;
  updatedAt: string;
};

async function handleResponse<T>(response: Response): Promise<T> {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data?.message || "Something went wrong. Please try again."
    );
  }

  return data;
}

/**
 * Get all categories
 */
export async function getCategories(
  includeInactive = true
): Promise<Category[]> {
  const response = await fetch(
    `${API_ENDPOINTS.categories.list}?includeInactive=${includeInactive}`,
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    }
  );

  const result = await handleResponse<
    Category[] | { data: Category[] }
  >(response);

  return Array.isArray(result) ? result : result.data;
}

/**
 * Get single category
 */
export async function getCategory(id: string): Promise<Category> {
  const response = await fetch(API_ENDPOINTS.categories.getById(id), {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  const result = await handleResponse<
    Category | { data: Category }
  >(response);

  return "data" in result ? result.data : result;
}

/**
 * Create category
 */
export async function createCategory(payload: {
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  isActive?: boolean;
  recurring?:boolean;
  fields?: {
    label: string;
    key: string;
    type: CategoryFieldType;
    placeholder?: string;
    isRequired?: boolean;
    sortOrder?: number;
    options?: {
      label: string;
      value: string;
      sortOrder?: number;
    }[];
  }[];
}): Promise<Category> {
  const response = await fetch(API_ENDPOINTS.categories.create, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  const result = await handleResponse<
    Category | { data: Category }
  >(response);

  return "data" in result ? result.data : result;
}

/**
 * Update category
 */
export async function updateCategory(
  id: string,
  payload: {
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  isActive?: boolean;
  recurring?:boolean;
  fields?: {
    label: string;
    key: string;
    type: CategoryFieldType;
    placeholder?: string;
    isRequired?: boolean;
    sortOrder?: number;
    options?: {
      label: string;
      value: string;
      sortOrder?: number;
    }[];
  }[];
}): Promise<Category> {
  console.log(id);
  const response = await fetch(API_ENDPOINTS.categories.update(id), {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  const result = await handleResponse<
    Category | { data: Category }
  >(response);

  return "data" in result ? result.data : result;
}

/**
 * Delete category
 */
export async function deleteCategory(id: string): Promise<void> {
  const response = await fetch(API_ENDPOINTS.categories.delete(id), {
    method: "DELETE",
    credentials: "include",
  });

  await handleResponse(response);
}

/**
 * Add field to category
 */
export async function createCategoryField(
  categoryId: string,
  payload: {
    label: string;
    key: string;
    type: CategoryFieldType;
    placeholder?: string;
    isRequired?: boolean;
    sortOrder?: number;
    options?: {
      label: string;
      value: string;
      sortOrder?: number;
    }[];
  }
): Promise<CategoryField> {
  const response = await fetch(
    API_ENDPOINTS.categories.fields(categoryId),
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    }
  );

  const result = await handleResponse<
    CategoryField | { data: CategoryField }
  >(response);

  return "data" in result ? result.data : result;
}

/**
 * Update category field
 */
export async function updateCategoryField(
  fieldId: string,
  payload: {
    label?: string;
    key?: string;
    type?: CategoryFieldType;
    placeholder?: string;
    isRequired?: boolean;
    sortOrder?: number;
  }
): Promise<CategoryField> {
  const response = await fetch(
    `${API_ENDPOINTS}/categories/fields/${fieldId}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    }
  );

  const result = await handleResponse<
    CategoryField | { data: CategoryField }
  >(response);

  return "data" in result ? result.data : result;
}

/**
 * Delete category field
 */
export async function deleteCategoryField(
  fieldId: string
): Promise<void> {
  const response = await fetch(
   API_ENDPOINTS.categories.fieldById(fieldId),
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  await handleResponse(response);
}