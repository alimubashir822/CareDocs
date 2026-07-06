import React from "react";
import { PrismaClient } from "@prisma/client";
import { getSessionUser } from "../../lib/auth-actions";
import { redirect } from "next/navigation";
import DashboardClient from "./dashboard-client";

const prisma = new PrismaClient();

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  // Query database counts
  const policyCount = await prisma.policy.count();
  const sopCount = await prisma.sOP.count();
  const courseCount = await prisma.course.count();
  const articleCount = await prisma.knowledgeArticle.count();

  // Query expired policies
  const expiredPolicies = await prisma.policy.findMany({
    where: {
      orgId: user.orgId,
      status: "EXPIRED",
    },
  });

  return (
    <DashboardClient
      user={user}
      policyCount={policyCount}
      sopCount={sopCount}
      courseCount={courseCount}
      articleCount={articleCount}
      expiredPolicies={expiredPolicies}
    />
  );
}
