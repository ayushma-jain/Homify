
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3001";

export const API_URL = API_BASE_URL;

export const API_ENDPOINTS = {
  auth: {
    signup: `${API_BASE_URL}/auth/signup`,
    login: `${API_BASE_URL}/auth/login`,
    me: `${API_BASE_URL}/auth/me`,
    logout: `${API_BASE_URL}/auth/logout`,
    test: `${API_BASE_URL}/auth/test`,
  },
   categories: {
    list: `${API_BASE_URL}/categories`,
    create: `${API_BASE_URL}/categories`,
    getById: (id: string) => `${API_BASE_URL}/categories/${id}`,
    update: (id: string) => `${API_BASE_URL}/categories/${id}`,
    delete: (id: string) => `${API_BASE_URL}/categories/${id}`,
    fieldById: (fieldId: string) =>
    `${API_BASE_URL}/categories/fields/${fieldId}`,
    fields: (categoryId: string) =>
    `${API_BASE_URL}/categories/${categoryId}/fields`,
  },

  householdItems: {
    list: `${API_BASE_URL}/household-items`,
    create: `${API_BASE_URL}/household-items`,
    getById: (id: string) =>
      `${API_BASE_URL}/household-items/${id}`,
    update: (id: string) =>
      `${API_BASE_URL}/household-items/${id}`,
    delete: (id: string) =>
      `${API_BASE_URL}/household-items/${id}`,
  },
};
