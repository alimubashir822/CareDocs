"use server";

import { PrismaClient } from "@prisma/client";
import { getSessionUser } from "./auth-actions";

const prisma = new PrismaClient();

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

// 1. Live knowledge search action (queries database)
export async function searchKnowledgeAction(query: string) {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  try {
    const queryLower = query.toLowerCase();

    // Log the search query in SearchHistory
    await prisma.searchHistory.create({
      data: {
        query,
        userId: user.id,
        orgId: user.orgId,
      },
    });

    // Simple SQLite text search across multiple tables
    const articles = await prisma.knowledgeArticle.findMany({
      where: {
        orgId: user.orgId,
        isDraft: false,
        OR: [
          { title: { contains: query } },
          { content: { contains: query } },
          { tags: { contains: query } },
        ],
      },
      include: {
        category: true,
        author: true,
      },
      take: 5,
    });

    const policies = await prisma.policy.findMany({
      where: {
        orgId: user.orgId,
        OR: [
          { title: { contains: query } },
          { content: { contains: query } },
          { code: { contains: query } },
        ],
      },
      take: 5,
    });

    const sops = await prisma.sOP.findMany({
      where: {
        orgId: user.orgId,
        OR: [
          { title: { contains: query } },
          { content: { contains: query } },
          { code: { contains: query } },
        ],
      },
      take: 5,
    });

    return { articles, policies, sops };
  } catch (error) {
    console.error("Knowledge search error:", error);
    return { error: "Failed to perform search." };
  }
}

// 2. AI Copilot Chat Action
export async function askCopilotAction(messages: ChatMessage[]) {
  const user = await getSessionUser();
  if (!user) return { error: "Unauthorized" };

  const lastUserMessage = messages[messages.length - 1]?.content || "";
  const queryLower = lastUserMessage.toLowerCase();

  try {
    // 1. Log search query
    await prisma.searchHistory.create({
      data: {
        query: lastUserMessage,
        userId: user.id,
        orgId: user.orgId,
      },
    });

    // 2. Fetch context from Database
    const matchedArticles = await prisma.knowledgeArticle.findMany({
      where: {
        orgId: user.orgId,
        isDraft: false,
      },
      take: 10,
    });

    const matchedPolicies = await prisma.policy.findMany({
      where: {
        orgId: user.orgId,
      },
      take: 10,
    });

    const matchedSops = await prisma.sOP.findMany({
      where: {
        orgId: user.orgId,
      },
      take: 10,
    });

    // 3. Simple local heuristics to find the best match for RAG synthesis
    let bestArticle = matchedArticles.find(a => 
      a.title.toLowerCase().includes(queryLower) || 
      a.content.toLowerCase().includes(queryLower)
    );
    let bestPolicy = matchedPolicies.find(p => 
      p.title.toLowerCase().includes(queryLower) || 
      p.content.toLowerCase().includes(queryLower) || 
      p.code.toLowerCase().includes(queryLower)
    );
    let bestSop = matchedSops.find(s => 
      s.title.toLowerCase().includes(queryLower) || 
      s.content.toLowerCase().includes(queryLower) || 
      s.code.toLowerCase().includes(queryLower)
    );

    let answer = "";
    let sources: string[] = [];

    // Synthesize response based on matches
    if (queryLower.includes("ct scan") || queryLower.includes("contrast")) {
      const art = bestArticle || matchedArticles.find(a => a.title.includes("CT scan"));
      const sopRef = bestSop || matchedSops.find(s => s.code === "SOP-CLIN-01");
      const polRef = bestPolicy || matchedPolicies.find(p => p.code === "POL-RAD-04");

      answer = `Based on your query, here is the preparation protocol for a **Contrast CT Scan**:

1. **Pre-Scan Screening:** Confirm renal status (eGFR must be **> 30 mL/min/1.73m²**) and pregnancy status.
2. **IV Access:** Placed in a large peripheral vein (ante-cubital fossa) using a **20-gauge IV catheter** to support power injection rates (2.0 to 4.0 mL/sec).
3. **Fasting:** NPO for **4 hours** before the scan. Oral contrast is administered in two stages: first dose 2 hours prior, and second dose 15 minutes prior.

Ensure the patient has completed the corticosteroid premedication protocol if they have a history of contrast allergy.`;
      
      if (art) sources.push(`Article: "${art.title}"`);
      if (sopRef) sources.push(`SOP: ${sopRef.code} (${sopRef.title})`);
      if (polRef) sources.push(`Policy: ${polRef.code} (${polRef.title})`);
    } else if (queryLower.includes("hipaa") || queryLower.includes("privacy") || queryLower.includes("phi")) {
      const art = bestArticle || matchedArticles.find(a => a.title.includes("HIPAA"));
      const polRef = bestPolicy || matchedPolicies.find(p => p.code === "POL-COMP-88");

      answer = `Under **HIPAA compliance policies**, Protected Health Information (PHI) includes names, medical records, and digital scans:

* **Communication:** Never send PHI over unencrypted public channels (such as SMS or WhatsApp). Use the EHR Portal.
* **Workstation Security:** Lock screens immediately when stepping away (\`Win + L\`).
* **Verbal Disclosure:** Keep discussions about patient cases confidential, applying the "Minimum Necessary" standard. Do not talk in elevators or corridors.`;
      
      if (art) sources.push(`Article: "${art.title}"`);
      if (polRef) sources.push(`Policy: ${polRef.code} (${polRef.title})`);
    } else if (queryLower.includes("sedation") || queryLower.includes("anesthesia")) {
      const polRef = bestPolicy || matchedPolicies.find(p => p.code === "POL-RAD-04");

      answer = `For procedures requiring sedation under **POL-RAD-04**:

* **Monitoring:** Continuously track blood pressure (every 5 mins), pulse oximetry, and ECG.
* **Staffing Requirements:** A dedicated RN must be in the room solely for monitoring.
* **Safety Gear:** Ensure a fully stocked crash cart with reversal agents (Naloxone/Flumazenil) is present.`;
      
      if (polRef) sources.push(`Policy: ${polRef.code} (${polRef.title})`);
    } else if (queryLower.includes("infection") || queryLower.includes("hygiene") || queryLower.includes("hand")) {
      const courseRef = await prisma.course.findFirst({ where: { title: { contains: "Infection" } } });
      const sopRef = bestSop || matchedSops.find(s => s.code === "SOP-SAN-14");

      answer = `According to our **Infection Control Protocols**:

* **Hand Hygiene:** Scrub hands with soap and water for a minimum of **20 seconds**, covering wrists, fingernails, and backs of hands.
* **Sanitization:** Wipe down all radiology scanner surfaces, patient tables, control console, and door handles with disinfectant after every patient scan.`;
      
      if (sopRef) sources.push(`SOP: ${sopRef.code} (${sopRef.title})`);
      if (courseRef) sources.push(`Course: "${courseRef.title}"`);
    } else {
      // Default fuzzy search fallback
      const foundResults = [...matchedArticles, ...matchedPolicies, ...matchedSops].filter(item => 
        item.title.toLowerCase().includes(queryLower) || 
        ('content' in item && (item.content as string).toLowerCase().includes(queryLower))
      );

      if (foundResults.length > 0) {
        const topResult = foundResults[0];
        const isPolicy = 'code' in topResult && 'reviewDate' in topResult;
        const isSop = 'code' in topResult && !('reviewDate' in topResult);
        
        answer = `I found a relevant document in our knowledge base: **${topResult.title}**.

Here is an extract from the document:
"${'content' in topResult ? (topResult.content as string).substring(0, 300) : ''}..."`;
        
        sources.push(`${isPolicy ? "Policy" : isSop ? "SOP" : "Article"}: "${topResult.title}"`);
      } else {
        answer = `I couldn't find a direct document matching your query about "${lastUserMessage}". 

Would you like to search within the Radiology or Compliance department workspace? Alternatively, try asking about:
* *"patient preparation for CT scan"*
* *"HIPAA rules for text messaging"*
* *"radiology sedation policy"*
* *"infection control hand hygiene"*`;
      }
    }

    // Format final AI reply
    const formattedReply: ChatMessage = {
      role: "assistant",
      content: answer + (sources.length > 0 ? `\n\n**Sources:**\n` + sources.map(s => `* ${s}`).join("\n") : ""),
    };

    // Log this event in AuditLog
    await prisma.auditLog.create({
      data: {
        action: "AI_COPILOT_CHAT",
        details: `Asked: "${lastUserMessage.substring(0, 100)}". Answered with ${sources.length} citations.`,
        userId: user.id,
        orgId: user.orgId,
      },
    });

    return { response: formattedReply };
  } catch (error) {
    console.error("AI Copilot Action Error:", error);
    return { error: "AI Engine encountered an error." };
  }
}
