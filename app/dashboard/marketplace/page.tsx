import React from "react";
import { getSessionUser } from "../../../lib/auth-actions";
import { redirect } from "next/navigation";
import MarketplaceClient from "./marketplace-client";

export default async function MarketplacePage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  return <MarketplaceClient user={user} />;
}
