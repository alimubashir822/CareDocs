import React from "react";
import { PrismaClient } from "@prisma/client";
import { getSessionUser } from "../../../lib/auth-actions";
import { redirect } from "next/navigation";
import LearningClient from "./learning-client";

const prisma = new PrismaClient();

export default async function LearningPortalPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  // Fetch courses with lessons and quizzes
  const courses = await prisma.course.findMany({
    where: {
      orgId: user.orgId,
    },
    include: {
      lessons: {
        orderBy: { order: "asc" },
      },
      quizzes: {
        include: {
          questions: true,
        },
      },
    },
  });

  // Fetch issued certificates for current user
  const certificates = await prisma.certificate.findMany({
    where: {
      userId: user.id,
    },
    include: {
      course: true,
    },
  });

  return (
    <LearningClient 
      user={user} 
      initialCourses={courses} 
      initialCertificates={certificates} 
    />
  );
}
