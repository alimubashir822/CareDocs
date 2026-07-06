import React from "react";
import { PrismaClient } from "@prisma/client";
import { getSessionUser } from "../../../lib/auth-actions";
import { redirect } from "next/navigation";
import PatientEducationClient from "./patient-education-client";

const prisma = new PrismaClient();

export default async function PatientEducationPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  // Fetch approved patient guides
  const guides = await prisma.patientEducation.findMany({
    where: {
      orgId: user.orgId,
    },
  });

  return (
    <PatientEducationClient 
      user={user} 
      initialGuides={guides} 
    />
  );
}
