
import type { HouseholdItem } from "@/components/dashboard/categories/household/HouseholdItemForm";
import { API_ENDPOINTS } from "@/lib/api";

// ============================================================
// RESPONSE ERROR HANDLER
// ============================================================

async function handleResponse(
  response: Response,
  defaultMessage: string,
) {
  if (response.ok) {
    return;
  }

  const result = await response.json().catch(() => null);

  if (response.status === 401) {
    throw new Error(
      result?.message ||
        "You are not authenticated. Please login again.",
    );
  }

  if (response.status === 403) {
    throw new Error(
      result?.message ||
        "You do not have permission to perform this action.",
    );
  }

  throw new Error(result?.message || defaultMessage);
}

// ============================================================
// GET HOUSEHOLD ITEMS
// ============================================================

export async function getHouseholdItems(
  categoryId?: string,
): Promise<HouseholdItem[]> {
  const url = new URL(API_ENDPOINTS.householdItems.list);

  if (categoryId) {
    url.searchParams.set("categoryId", categoryId);
  }

  const response = await fetch(url.toString(), {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  await handleResponse(
    response,
    "Failed to load household items.",
  );

  return response.json();
}

// ============================================================
// GET SINGLE HOUSEHOLD ITEM
// ============================================================

export async function getHouseholdItem(
  id: string,
): Promise<HouseholdItem> {
  const response = await fetch(
    API_ENDPOINTS.householdItems.getById(id),
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    },
  );

  await handleResponse(
    response,
    "Failed to load household item.",
  );

  return response.json();
}

// ============================================================
// CREATE
// ============================================================

export async function createHouseholdItem(
  data: {
    name: string;
    categoryId: string;
    values: Record<string, unknown>;
    description?: string;
  },
): Promise<HouseholdItem> {
  const response = await fetch(
    API_ENDPOINTS.householdItems.create,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    },
  );

  await handleResponse(
    response,
    "Failed to create household item.",
  );

  return response.json();
}

// ============================================================
// UPDATE
// ============================================================

export async function updateHouseholdItem(
  id: string,
  data: {
    name: string;
    categoryId: string;
    values: Record<string, unknown>;
    description?: string;
  },
): Promise<HouseholdItem> {
  const response = await fetch(
    API_ENDPOINTS.householdItems.update(id),
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    },
  );

  await handleResponse(
    response,
    "Failed to update household item.",
  );

  return response.json();
}

// ============================================================
// DELETE
// ============================================================

export async function deleteHouseholdItem(
  id: string,
): Promise<void> {
  const response = await fetch(
    API_ENDPOINTS.householdItems.delete(id),
    {
      method: "DELETE",
      credentials: "include",
    },
  );

  await handleResponse(
    response,
    "Failed to delete household item.",
  );
}
