"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  role: string;
  departmentId: string | null;
  departmentName: string | null;
  orgId: string;
  orgName: string;
};

export async function loginUserAction(email: string) {
  try {
    // 1. Fetch user from database
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        department: true,
        organization: true,
      },
    });

    if (!user) {
      return { error: "Invalid user credentials. Please try admin@medknow.com, doctor@medknow.com, nurse@medknow.com, or staff@medknow.com." };
    }

    if (user.status !== "ACTIVE") {
      return { error: "This user account is suspended." };
    }

    // 2. Prepare session data
    const sessionData: SessionUser = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      departmentId: user.departmentId,
      departmentName: user.department ? user.department.name : null,
      orgId: user.orgId,
      orgName: user.organization.name,
    };

    // 3. Set cookie (Next.js cookies() is async in v15/16)
    const cookieStore = await cookies();
    cookieStore.set("medknow_session", JSON.stringify(sessionData), {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });
  } catch (error) {
    console.error("Login Server Action Error:", error);
    return { error: "An unexpected error occurred during sign in." };
  }

  // 4. Redirect
  redirect("/dashboard");
}

export async function logoutUserAction() {
  const cookieStore = await cookies();
  cookieStore.delete("medknow_session");
  redirect("/login");
}

export async function getSessionUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("medknow_session");
    if (!sessionCookie || !sessionCookie.value) {
      return null;
    }
    return JSON.parse(sessionCookie.value) as SessionUser;
  } catch (e) {
    return null;
  }
}
