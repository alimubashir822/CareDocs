"use server";

import { PrismaClient } from "@prisma/client";
import { getSessionUser } from "./auth-actions";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

export async function issueCertificateAction(courseId: string) {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  try {
    // 1. Check if certificate already exists
    const existing = await prisma.certificate.findFirst({
      where: {
        userId: user.id,
        courseId: courseId,
      },
    });

    if (existing) {
      return { certificate: existing };
    }

    // 2. Generate random serial number
    const prefix = "CERT";
    const randomHex = Math.floor(100000 + Math.random() * 900000).toString(10);
    const serialNumber = `${prefix}-${randomHex}`;

    // 3. Create certificate in DB
    const certificate = await prisma.certificate.create({
      data: {
        userId: user.id,
        courseId: courseId,
        serialNumber,
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // Valid for 1 year
      },
    });

    // 4. Log in AuditLog
    await prisma.auditLog.create({
      data: {
        action: "ISSUE_CERTIFICATE",
        details: `Issued certificate ${serialNumber} for course ${courseId}`,
        userId: user.id,
        orgId: user.orgId,
      },
    });

    revalidatePath("/dashboard/learning");
    return { certificate };
  } catch (error) {
    console.error("Failed to issue certificate:", error);
    return { error: "Failed to issue certificate." };
  }
}
