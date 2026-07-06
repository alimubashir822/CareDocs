import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seeding...");

  // 1. Clean existing records in reverse dependency order
  await prisma.searchHistory.deleteMany({});
  await prisma.auditLog.deleteMany({});
  await prisma.aIChatMessage.deleteMany({});
  await prisma.aIChat.deleteMany({});
  await prisma.patientEducation.deleteMany({});
  await prisma.certificate.deleteMany({});
  await prisma.quizQuestion.deleteMany({});
  await prisma.quiz.deleteMany({});
  await prisma.lesson.deleteMany({});
  await prisma.course.deleteMany({});
  await prisma.sOP.deleteMany({});
  await prisma.policy.deleteMany({});
  await prisma.knowledgeArticle.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.department.deleteMany({});
  await prisma.organization.deleteMany({});

  console.log("Cleaned existing data.");

  // 2. Create Organization
  const org = await prisma.organization.create({
    data: {
      name: "CareDocs Health Group",
      slug: "caredocs-health",
      logoUrl: "/logo.png",
    },
  });
  console.log(`Created Organization: ${org.name}`);

  // 3. Create Departments
  const radiology = await prisma.department.create({
    data: { name: "Radiology", slug: "radiology", orgId: org.id },
  });
  const dental = await prisma.department.create({
    data: { name: "Dental", slug: "dental", orgId: org.id },
  });
  const cardiology = await prisma.department.create({
    data: { name: "Cardiology", slug: "cardiology", orgId: org.id },
  });
  const pediatrics = await prisma.department.create({
    data: { name: "Pediatrics", slug: "pediatrics", orgId: org.id },
  });
  const billing = await prisma.department.create({
    data: { name: "Billing & Finance", slug: "billing", orgId: org.id },
  });
  const hr = await prisma.department.create({
    data: { name: "Human Resources", slug: "hr", orgId: org.id },
  });
  const it = await prisma.department.create({
    data: { name: "Information Technology", slug: "it", orgId: org.id },
  });
  console.log("Created Departments.");

  // 4. Create Users (Simple password representation)
  const passwordHash = "demo_password_hash"; // Simplified for presentation purposes
  const adminUser = await prisma.user.create({
    data: {
      email: "admin@medknow.com",
      passwordHash,
      name: "Dr. Sarah Jenkins",
      role: "ADMIN",
      status: "ACTIVE",
      orgId: org.id,
      departmentId: radiology.id,
    },
  });
  const doctorUser = await prisma.user.create({
    data: {
      email: "doctor@medknow.com",
      passwordHash,
      name: "Dr. Robert Chen",
      role: "DOCTOR",
      status: "ACTIVE",
      orgId: org.id,
      departmentId: radiology.id,
    },
  });
  const nurseUser = await prisma.user.create({
    data: {
      email: "nurse@medknow.com",
      passwordHash,
      name: "Nurse Emily Taylor",
      role: "NURSE",
      status: "ACTIVE",
      orgId: org.id,
      departmentId: pediatrics.id,
    },
  });
  const staffUser = await prisma.user.create({
    data: {
      email: "staff@medknow.com",
      passwordHash,
      name: "John Doe",
      role: "STAFF",
      status: "ACTIVE",
      orgId: org.id,
      departmentId: billing.id,
    },
  });
  console.log("Created Users.");

  // 5. Create Categories
  const clinicalCat = await prisma.category.create({
    data: {
      name: "Clinical Procedures",
      slug: "clinical-procedures",
      description: "Standard clinical workflows, patient preparations, and treatment guides.",
      orgId: org.id,
    },
  });
  const complianceCat = await prisma.category.create({
    data: {
      name: "Compliance & Regulatory",
      slug: "compliance-regulatory",
      description: "HIPAA compliance guidelines, OSHA standards, and medical ethics.",
      orgId: org.id,
    },
  });
  const onboardingCat = await prisma.category.create({
    data: {
      name: "General Onboarding",
      slug: "general-onboarding",
      description: "Basic clinical systems training, department structures, and directory.",
      orgId: org.id,
    },
  });
  const equipmentCat = await prisma.category.create({
    data: {
      name: "Equipment Guides",
      slug: "equipment-guides",
      description: "Operation manuals, safety protocols, and calibration guides for devices.",
      orgId: org.id,
    },
  });
  console.log("Created Categories.");

  // 6. Create Knowledge Articles
  const ctScanArticle = await prisma.knowledgeArticle.create({
    data: {
      title: "How do we prepare a patient for a CT scan?",
      content: `### Patient Preparation Protocol for Computed Tomography (CT) Scan

Computed Tomography (CT) scans require meticulous patient preparation to ensure image quality and patient safety, particularly when intravenous or oral contrast agents are utilized.

#### 1. Pre-Scan Screening
* **Verify Pregnancy Status:** All female patients of childbearing age (12–55) must be screened. If pregnant, consult the radiologist to evaluate alternative imaging (e.g., MRI, Ultrasound).
* **Renal Function Check:** For patients receiving IV iodinated contrast who are over 60, or have a history of renal disease, diabetes, or hypertension, obtain a recent serum creatinine/eGFR level (within 30 days). **eGFR must be > 30 mL/min/1.73m²**.
* **Allergy Assessment:** Inquire specifically about previous reactions to iodinated contrast. If minor/moderate reactions occurred, document and check if a corticosteroid premedication protocol (e.g., Prednisone 50mg at 13, 7, and 1 hour before scan) has been completed.

#### 2. Dietary Instructions
* **Contrast Scans (Abdomen/Pelvis):** NPO (nothing by mouth) for **4 hours** prior to the exam. Clear liquids are permitted.
* **Non-Contrast Scans:** No dietary restrictions are necessary.
* **Oral Contrast Administration:** If oral contrast (Barium sulfate or dilute Omnipaque) is ordered:
  - Administer the first dose (approx. 450 mL) **2 hours** prior to the scan.
  - Administer the second dose (approx. 250 mL) **15 minutes** before scanning to outline the stomach and duodenum.

#### 3. Patient Dress & Metal Removal
* Instruct patient to change into a hospital gown.
* Remove all metal objects from the area of interest: jewelry, hairpins, eyeglasses, dentures, hearing aids, and clothing with metal zippers or snaps.

#### 4. IV Access Requirements (For IV Contrast)
* A minimum **20-gauge IV catheter** is preferred, placed in a large peripheral vein (preferably the antecubital fossa) to support power injection rates (typically 2.0 to 4.0 mL/sec).
* Test patency by flushing with 10 mL of sterile normal saline. Watch and feel for extravasation.`,
      isDraft: false,
      tags: "CT,Radiology,Contrast,Preparation,Clinical Protocol",
      viewCount: 154,
      usefulCount: 42,
      unusefulCount: 1,
      orgId: org.id,
      categoryId: clinicalCat.id,
      authorId: doctorUser.id,
    },
  });

  const hipaaArticle = await prisma.knowledgeArticle.create({
    data: {
      title: "HIPAA Compliance Quick Reference Guide",
      content: `### HIPAA Privacy and Security Rule Quick Reference

This guide serves as a quick compliance checklist for safeguarding Protected Health Information (PHI) in your daily clinical workflows.

#### 1. What is PHI?
Protected Health Information (PHI) includes any individually identifiable health data, such as:
* Name, Address, Date of Birth, Phone Number, Email
* Social Security Number (SSN), Medical Record Number (MRN)
* Clinical notes, diagnoses, prescriptions, billing records, and digital images

#### 2. Verbal Communication Rules
* **The Minimum Necessary Standard:** Only share PHI with colleagues who *need* the information to provide care. Do not discuss patients in public areas such as corridors, elevators, or the clinic cafeteria.
* **Family Discussions:** You may share relevant information with family members or caretakers *only* if the patient verbally consents or does not object when given the opportunity.

#### 3. Digital PHI Security (ePHI)
* **Never Share Passwords:** Accessing clinical EHR accounts using another staff member's credentials is a severe compliance violation.
* **Automatic Screen Lock:** Always lock your computer screen (\`Win + L\`) when stepping away from your workstation.
* **Approved Communication Platforms:** Never text patient names, MRNs, or medical photos via SMS, WhatsApp, or iMessage. Use only the clinic's secure, encrypted messaging platform (e.g., EHR portal messaging).
* **Email Safeguards:** Do not send unencrypted emails containing PHI to external parties. Use the \`[SECURE]\` email tag to trigger gateway encryption when emailing outside the organization.`,
      isDraft: false,
      tags: "HIPAA,Compliance,Privacy,ePHI,Legal",
      viewCount: 210,
      usefulCount: 58,
      unusefulCount: 0,
      orgId: org.id,
      categoryId: complianceCat.id,
      authorId: adminUser.id,
    },
  });
  console.log("Created Knowledge Articles.");

  // 7. Create Policies
  const activePolicy1 = await prisma.policy.create({
    data: {
      title: "Clinical Sedation Policy for Radiology Procedures",
      content: "This policy establishes the standards for administering and monitoring minimal and moderate sedation during interventional radiology scans. Requires continuous pulse oximetry, ECG, and blood pressure monitoring at 5-minute intervals. A dedicated RN must be present to monitor the patient and have immediate access to resuscitation equipment (crash cart) and reversal agents (Naloxone, Flumazenil).",
      code: "POL-RAD-04",
      version: "2.1",
      status: "ACTIVE",
      reviewDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000), // In 6 months
      orgId: org.id,
      departmentId: radiology.id,
      creatorId: adminUser.id,
      approverId: adminUser.id,
    },
  });

  const activePolicy2 = await prisma.policy.create({
    data: {
      title: "Emergency Cardiac Resuscitation Protocol",
      content: "Defines the immediate response plan in the event of cardiac arrest. Staff must initiate CPR immediately, call the crash cart response team (Code Blue), and deploy the nearest Automated External Defibrillator (AED). All nursing and clinical staff must hold active Basic Life Support (BLS) and Advanced Cardiac Life Support (ACLS) certificates.",
      code: "POL-CARD-12",
      version: "4.0",
      status: "ACTIVE",
      reviewDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // In 3 months
      orgId: org.id,
      departmentId: cardiology.id,
      creatorId: doctorUser.id,
      approverId: adminUser.id,
    },
  });

  // Outdated / Expired Policy to show alert capabilities
  const expiredPolicy = await prisma.policy.create({
    data: {
      title: "Patient Health Information Access & Storage Policy",
      content: "Defines protocols for archiving paper records and accessing historical digital records. Archive physical files in room 4B with double locks. Retrieve via sign-out log. Note: This policy requires major updates to match current digital archive structures and needs immediate review.",
      code: "POL-COMP-88",
      version: "1.2",
      status: "EXPIRED",
      reviewDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Expired 30 days ago
      orgId: org.id,
      departmentId: billing.id,
      creatorId: adminUser.id,
      approverId: adminUser.id,
    },
  });
  console.log("Created Policies.");

  // 8. Create SOPs
  await prisma.sOP.create({
    data: {
      title: "Standard Protocol for Patient Contrast IV Insertion",
      content: "1. Perform hand hygiene and identify the patient using two identifiers. 2. Explain procedure and inspect veins, selecting the antecubital fossa if possible. 3. Apply tourniquet and sanitize site with chlorhexidine. 4. Insert 20G IV catheter at a 15-30 degree angle. 5. Secure with transparent dressing and flush with 10mL normal saline.",
      code: "SOP-CLIN-01",
      version: "1.0",
      status: "ACTIVE",
      orgId: org.id,
      departmentId: radiology.id,
      creatorId: doctorUser.id,
    },
  });
  await prisma.sOP.create({
    data: {
      title: "Radiology Imaging Room Post-Scan Sanitization",
      content: "1. Wipe down CT gantry, patient table, and armboards with approved disinfectant wipes. 2. Sanitize high-touch surfaces including control console, keyboard, door handles, and safety buttons. 3. Dispose of used linens in designated laundry hamper. 4. Empty hazardous waste bin if contrast materials were discarded.",
      code: "SOP-SAN-14",
      version: "2.0",
      status: "ACTIVE",
      orgId: org.id,
      departmentId: radiology.id,
      creatorId: doctorUser.id,
    },
  });
  console.log("Created SOPs.");

  // 9. Create Courses & Lessons & Quizzes
  const hipaaCourse = await prisma.course.create({
    data: {
      title: "HIPAA Privacy, Security, & Breach Notification Refresher (2026)",
      description: "Annual mandatory training for all healthcare employees on HIPAA rules, administrative safeguards, and patient rights.",
      coverImage: "/images/hipaa-cover.jpg",
      estimatedTime: "30 mins",
      orgId: org.id,
      departmentId: hr.id,
      creatorId: adminUser.id,
    },
  });

  await prisma.lesson.create({
    data: {
      title: "1. Introduction to PHI & the Privacy Rule",
      content: "The Privacy Rule controls how Protected Health Information (PHI) is used and shared. Key requirements include obtaining patient authorization for non-treatment disclosures, adhering to the Minimum Necessary rule, and ensuring physical patient privacy during consultations. Patient rights include the right to inspect their records, obtain a copy, and request corrections.",
      order: 1,
      courseId: hipaaCourse.id,
    },
  });

  await prisma.lesson.create({
    data: {
      title: "2. Security Standards, Devices, & Breaches",
      content: "The Security Rule covers electronic PHI (ePHI). Key principles include: 1. Password security - never write down or share passwords. 2. Device locks - lock screens immediately when stepping away. 3. Secure transmission - encrypt files and avoid public messaging. Under the Breach Notification Rule, any unauthorized disclosure of PHI must be logged. Breaches affecting 500+ individuals must be reported immediately to HHS and local media.",
      order: 2,
      courseId: hipaaCourse.id,
    },
  });

  const hipaaQuiz = await prisma.quiz.create({
    data: {
      title: "HIPAA Certification Assessment",
      courseId: hipaaCourse.id,
      passingScore: 70,
    },
  });

  await prisma.quizQuestion.create({
    data: {
      question: "Which of the following is NOT considered Protected Health Information (PHI)?",
      optionsJson: JSON.stringify([
        "A patient's home address and telephone number",
        "An anonymized, aggregated count of patients treated for influenza in a city",
        "A medical photograph showing the patient's forearm tattoo",
        "The patient's clinical diagnosis and billing invoice"
      ]),
      correctAnswerIndex: 1,
      quizId: hipaaQuiz.id,
    },
  });

  await prisma.quizQuestion.create({
    data: {
      question: "When is it acceptable to send a patient's lab results via standard SMS text messaging?",
      optionsJson: JSON.stringify([
        "When the patient requests it and has signed a disclosure waiver",
        "Whenever you need to communicate with a consulting doctor quickly",
        "It is never acceptable because SMS is unencrypted and insecure",
        "If you use the patient's initials instead of their full name"
      ]),
      correctAnswerIndex: 2,
      quizId: hipaaQuiz.id,
    },
  });

  await prisma.quizQuestion.create({
    data: {
      question: "What is the 'Minimum Necessary' standard under HIPAA?",
      optionsJson: JSON.stringify([
        "Staff should spend the minimum amount of time discussing cases",
        "Doctors should only request the minimum required fee from patients",
        "Users must limit disclosures of PHI to the minimum amount required to achieve the purpose",
        "The minimum number of digital records that must be backed up weekly"
      ]),
      correctAnswerIndex: 2,
      quizId: hipaaQuiz.id,
    },
  });

  // Course 2: Infection Control
  const infectionCourse = await prisma.course.create({
    data: {
      title: "Infection Prevention & Control Protocols",
      description: "Critical procedures for sanitization, PPE donning/doffing, and preventing healthcare-acquired infections.",
      coverImage: "/images/infection-cover.jpg",
      estimatedTime: "45 mins",
      orgId: org.id,
      departmentId: pediatrics.id,
      creatorId: adminUser.id,
    },
  });

  await prisma.lesson.create({
    data: {
      title: "1. Hand Hygiene & Friction",
      content: "Hand hygiene is the single most effective way to prevent the spread of pathogens. Perform hand hygiene before patient contact, before clean/aseptic procedures, after body fluid exposure risk, after touching a patient, and after touching patient surroundings. Rub hands with soap and water for at least 20 seconds, covering all surfaces including wrists, backs of hands, and under fingernails.",
      order: 1,
      courseId: infectionCourse.id,
    },
  });

  const infectionQuiz = await prisma.quiz.create({
    data: {
      title: "Infection Control Certification",
      courseId: infectionCourse.id,
      passingScore: 80,
    },
  });

  await prisma.quizQuestion.create({
    data: {
      question: "What is the recommended minimum duration for scrubbing hands with soap and water?",
      optionsJson: JSON.stringify([
        "5 seconds",
        "10 seconds",
        "20 seconds",
        "60 seconds"
      ]),
      correctAnswerIndex: 2,
      quizId: infectionQuiz.id,
    },
  });

  console.log("Created Courses & Lessons.");

  // 10. Create Patient Education
  await prisma.patientEducation.create({
    data: {
      title: "Patient Guide: Preparing for your Contrast CT Scan",
      contentJson: JSON.stringify({
        introduction: "Your doctor has scheduled a Computed Tomography (CT) scan with contrast. This quick guide will help you prepare so that your appointment goes smoothly.",
        fasting: "Please do not eat or drink anything (except water) for 4 hours before your exam. You may take your usual medications with water.",
        attire: "Wear comfortable, loose clothing. You will be asked to change into a gown. Please leave jewelry, hairpins, and keys at home since metal blocks the scan.",
        faqs: [
          { q: "What is contrast?", a: "Contrast is a special fluid injected into an IV to highlight blood vessels and organs on the images." },
          { q: "How will the IV feel?", a: "You may feel a warm flush or a metallic taste in your mouth when it is injected. This is normal and lasts under a minute." }
        ]
      }),
      specialty: "Radiology",
      language: "English",
      isApproved: true,
      orgId: org.id,
    },
  });

  await prisma.patientEducation.create({
    data: {
      title: "Guía del paciente: Preparación para su tomografía (CT)",
      contentJson: JSON.stringify({
        introduction: "Su médico ha programado una tomografía computarizada (CT) con contraste. Esta guía rápida le ayudará a prepararse.",
        fasting: "No coma ni beba nada (excepto agua) durante las 4 horas previas a su examen.",
        attire: "Use ropa cómoda y holgada. Deberá quitarse todos los objetos metálicos como joyas y anteojos.",
        faqs: [
          { q: "¿Qué es el contraste?", a: "Es un líquido especial inyectado para resaltar los órganos y vasos sanguíneos." }
        ]
      }),
      specialty: "Radiology",
      language: "Spanish",
      isApproved: true,
      orgId: org.id,
    },
  });

  console.log("Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
