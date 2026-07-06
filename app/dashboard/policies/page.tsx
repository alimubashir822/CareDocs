import React from "react";
import { PrismaClient } from "@prisma/client";
import { getSessionUser } from "../../../lib/auth-actions";
import { redirect } from "next/navigation";
import PoliciesClient from "./policies-client";

const prisma = new PrismaClient();

export default async function PoliciesPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  // Fetch all policies
  const policies = await prisma.policy.findMany({
    where: {
      orgId: user.orgId,
    },
    include: {
      department: true,
      creator: true,
    },
    orderBy: { code: "asc" },
  });

  // Fetch all SOPs
  const sops = await prisma.sOP.findMany({
    where: {
      orgId: user.orgId,
    },
    include: {
      department: true,
      creator: true,
    },
    orderBy: { code: "asc" },
  });

  // Fetch all departments
  const departments = await prisma.department.findMany({
    where: {
      orgId: user.orgId,
    },
  });

  return (
    <PoliciesClient 
      user={user} 
      initialPolicies={policies} 
      initialSops={sops} 
      departments={departments}
    />
  );
}
