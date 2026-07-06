import React from "react";
import { getSessionUser } from "../../lib/auth-actions";
import { redirect } from "next/navigation";
import LayoutClient from "./layout-client";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login");
  }

  return <LayoutClient user={user}>{children}</LayoutClient>;
}
