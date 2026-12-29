import { cookies } from "next/headers";

export async function getCurrentUser() {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get("session");

    if (!session) {
      return null;
    }

    const response = await fetch(
      `${process.env.BACKEND_URL}/api/auth/me`,
      {
        method: "GET",
        headers: {
          Cookie: `session=${session.value}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    return data.user ?? null;
  } catch (error) {
    console.error("Get current user error:", error);
    return null;
  }
}