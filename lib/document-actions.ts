"use server";

import { PrismaClient } from "@prisma/client";
import { getSessionUser } from "./auth-actions";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

export async function createSopAction(formData: {
  title: string;
  code: string;
  version: string;
  content: string;
  departmentId: string | null;
}) {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  if (!formData.title || !formData.code || !formData.content) {
    return { error: "Title, Code, and Content are required fields." };
  }

  try {
    const newSop = await prisma.sOP.create({
      data: {
        title: formData.title,
        code: formData.code,
        version: formData.version || "1.0",
        content: formData.content,
        status: "ACTIVE",
        orgId: user.orgId,
        departmentId: formData.departmentId || user.departmentId,
        creatorId: user.id,
      },
    });

    // Log the event in AuditLog
    await prisma.auditLog.create({
      data: {
        action: "CREATE_SOP",
        details: `Created new SOP ${newSop.code} - ${newSop.title}`,
        userId: user.id,
        orgId: user.orgId,
      },
    });

    revalidatePath("/dashboard/policies");
    return { sop: newSop };
  } catch (error) {
    console.error("Failed to create SOP:", error);
    return { error: "Failed to save the SOP to database." };
  }
}

export async function createPolicyAction(formData: {
  title: string;
  code: string;
  version: string;
  content: string;
  departmentId: string | null;
  reviewMonths: number;
}) {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  if (!formData.title || !formData.code || !formData.content) {
    return { error: "Title, Code, and Content are required fields." };
  }

  try {
    const reviewDate = new Date();
    reviewDate.setMonth(reviewDate.getMonth() + (formData.reviewMonths || 6));

    const newPolicy = await prisma.policy.create({
      data: {
        title: formData.title,
        code: formData.code,
        version: formData.version || "1.0",
        content: formData.content,
        status: "ACTIVE",
        reviewDate,
        orgId: user.orgId,
        departmentId: formData.departmentId || user.departmentId,
        creatorId: user.id,
        approverId: user.id, // Auto-approve for demo
      },
    });

    // Log in AuditLog
    await prisma.auditLog.create({
      data: {
        action: "CREATE_POLICY",
        details: `Created and approved Policy ${newPolicy.code} - ${newPolicy.title}`,
        userId: user.id,
        orgId: user.orgId,
      },
    });

    revalidatePath("/dashboard/policies");
    return { policy: newPolicy };
  } catch (error) {
    console.error("Failed to create Policy:", error);
    return { error: "Failed to save the Policy to database." };
  }
}

export async function installMarketplacePackAction(packName: string) {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  try {
    if (packName === "dental") {
      // Create Dental SOPs & Policies
      await prisma.policy.create({
        data: {
          title: "POL-DENT-01: Radiation Exposure Limits in Dental Practices",
          code: "POL-DENT-01",
          version: "1.0",
          content: "1. Staff members must maintain a safe distance of 6 feet from the cone during exposure.\n2. Lead aprons with thyroid shields must be provided for all patients.\n3. Dosimeter badges are mandatory for full-time technicians and reviewed monthly.",
          status: "ACTIVE",
          reviewDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
          orgId: user.orgId,
          creatorId: user.id,
        }
      });
      await prisma.sOP.create({
        data: {
          title: "SOP-DENT-05: Dental Sensor Autoclave and Sterilization Procedures",
          code: "SOP-DENT-05",
          version: "1.0",
          content: "1. Remove dental sensors and disposable plastic barriers immediately after patient discharge.\n2. Clean sensors with isopropyl alcohol wipes (do not submerge in liquids).\n3. Sterilize metal instruments in the autoclave at 121 degrees C for 30 minutes.",
          status: "ACTIVE",
          orgId: user.orgId,
          creatorId: user.id,
        }
      });
    } else if (packName === "osha") {
      await prisma.policy.create({
        data: {
          title: "POL-OSHA-03: Bloodborne Pathogens Exposure Control",
          code: "POL-OSHA-03",
          version: "1.0",
          content: "1. Universal precautions must be observed to prevent contact with blood or body fluids.\n2. Sharps disposal boxes must be checked daily and replaced when 3/4 full.\n3. Exposure incidents require immediate washing, supervisor notice, and medical evaluation.",
          status: "ACTIVE",
          reviewDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
          orgId: user.orgId,
          creatorId: user.id,
        }
      });
    } else if (packName === "hipaa") {
      await prisma.policy.create({
        data: {
          title: "POL-HIPAA-09: Secure Electronic Communication Standards",
          code: "POL-HIPAA-09",
          version: "1.0",
          content: "1. Patient health information (PHI) must never be transmitted via SMS or unencrypted channels.\n2. Email communications containing PHI must use the corporate encrypted portal.\n3. Mobile devices accessing corporate networks must have biometrics enabled.",
          status: "ACTIVE",
          reviewDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
          orgId: user.orgId,
          creatorId: user.id,
        }
      });
    }

    // Log in AuditLog
    await prisma.auditLog.create({
      data: {
        action: "INSTALL_PACK",
        details: `Installed Marketplace Pack: ${packName}`,
        userId: user.id,
        orgId: user.orgId,
      },
    });

    revalidatePath("/dashboard/policies");
    return { success: true };
  } catch (error) {
    console.error("Failed to install pack:", error);
    return { error: "Failed to install the marketplace pack." };
  }
}
