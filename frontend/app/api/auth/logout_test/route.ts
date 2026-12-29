import { cookies } from "next/headers";
import crypto from "crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function hashToken(token: string) {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
}

export async function POST() {
  try {
    const cookieStore = await cookies();

    const token = cookieStore.get("session")?.value;

    if (token) {
      const tokenHash = hashToken(token);

      await prisma.userSession.updateMany({
        where: {
          tokenHash,
        },
        data: {
          revokedAt: new Date(),
        },
      });
    }

    cookieStore.delete("session");

    return NextResponse.json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    console.error("Logout error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Logout failed",
      },
      {
        status: 500,
      }
    );
  }
}