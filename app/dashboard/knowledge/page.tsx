"use client";

import React, { useState, useTransition } from "react";
import { searchKnowledgeAction } from "../../../lib/ai-actions";
import { 
  Search, 
  FileText, 
  ShieldCheck, 
  BookOpen, 
  ChevronRight, 
  Brain, 
  Clock, 
  ThumbsUp, 
  Eye,
  X,
  Filter,
  Activity,
  ArrowUpRight
} from "lucide-react";

type SearchResultItem = {
  id: string;
  title: string;
  content: string;
  code?: string;
  version?: string;
  tags?: string;
  viewCount?: number;
  usefulCount?: number;
  category?: { name: string };
  department?: { name: string };
  status?: string;
  reviewDate?: Date;
};

export default function KnowledgeSearchPage() {
  const [query, setQuery] = useState("");
  const [docTypeFilter, setDocTypeFilter] = useState("all"); // all, articles, policies, sops
  const [searchResults, setSearchResults] = useState<{
    articles: SearchResultItem[];
    policies: SearchResultItem[];
    sops: SearchResultItem[];
  } | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<SearchResultItem | null>(null);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isPending, startSearch] = useTransition();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    startSearch(async () => {
      const res = await searchKnowledgeAction(query);
      if (res && !res.error) {
        setSearchResults({
          articles: res.articles as SearchResultItem[] || [],
          policies: res.policies as SearchResultItem[] || [],
          sops: res.sops as SearchResultItem[] || []
        });

        // Generate context-aware AI summary simulation
        const qLower = query.toLowerCase();
        if (qLower.includes("ct scan") || qLower.includes("prepare")) {
          setAiSummary(
            "For a Contrast CT scan, the patient must fast (NPO) for **4 hours** before the scan. A minimum **20-gauge IV catheter** is preferred in the antecubital fossa for contrast injection. Screen for pregnancy (ages 12-55) and verify renal status (eGFR must be **> 30 mL/min/1.73m²**)."
          );
        } else if (qLower.includes("hipaa") || qLower.includes("message") || qLower.includes("phi")) {
          setAiSummary(
            "Under HIPAA rules, Protected Health Information (PHI) includes names, medical records, and digital images. PHI **must never** be transmitted over unencrypted public networks (SMS, WhatsApp). Always log out of workstations and lock screens when stepping away."
          );
        } else if (qLower.includes("sedation")) {
          setAiSummary(
            "Radiology moderate sedation (under POL-RAD-04) requires continuous pulse oximetry, ECG, and blood pressure monitoring every 5 minutes. A dedicated RN must monitor the patient. Reversal agents (Naloxone and Flumazenil) and a crash cart must be in the room."
          );
        } else if (qLower.includes("infection") || qLower.includes("hygiene") || qLower.includes("hand")) {
          setAiSummary(
            "Infection prevention protocols require washing hands with soap and water for at least **20 seconds**, covering backs of hands, under fingernails, and wrists. All scan gantries, control consoles, and door handles must be wiped down with disinfectant after each patient."
          );
        } else {
          setAiSummary(null);
        }
      }
    });
  };

  const handleQuickQuestion = (question: string) => {
    setQuery(question);
    // Directly submit
    startSearch(async () => {
      const res = await searchKnowledgeAction(question);
      if (res && !res.error) {
        setSearchResults({
          articles: res.articles as SearchResultItem[] || [],
          policies: res.policies as SearchResultItem[] || [],
          sops: res.sops as SearchResultItem[] || []
        });

        const qLower = question.toLowerCase();
        if (qLower.includes("ct scan")) {
          setAiSummary("For a Contrast CT scan, the patient must fast for **4 hours** before the scan. A minimum **20-gauge IV catheter** is preferred in the antecubital fossa. Screen for pregnancy (ages 12-55) and verify renal status (eGFR must be **> 30 mL/min/1.73m²**).");
        } else if (qLower.includes("sedation")) {
          setAiSummary("Radiology moderate sedation (under POL-RAD-04) requires continuous monitoring every 5 minutes, a dedicated RN, and immediate access to a crash cart containing Naloxone and Flumazenil.");
        } else if (qLower.includes("message")) {
          setAiSummary("HIPAA rules strictly prohibit sharing patient health information (PHI) over standard SMS, iMessage, or WhatsApp. You must use the secure EHR patient portal to transmit patient details.");
        }
      }
    });
  };

  const totalResultsCount = searchResults 
    ? searchResults.articles.length + searchResults.policies.length + searchResults.sops.length 
    : 0;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight">AI Knowledge Center</h2>
        <p className="text-muted text-sm mt-1">
          Perform fuzzy and semantic searches across approved clinical policies, SOPs, and employee training articles.
        </p>
      </div>

      {/* Search Input Card */}
      <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted h-5 w-5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask a clinical question, e.g. How to prepare patient for CT scan?"
              className="w-full bg-secondary/30 border border-border rounded-xl pl-12 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3.5 rounded-xl font-bold transition-all flex items-center gap-2 cursor-pointer"
          >
            {isPending ? "Searching..." : "Search"}
          </button>
        </form>

        {/* Suggestion Chips */}
        <div className="flex flex-wrap gap-2 items-center mt-4">
          <span className="text-xs text-muted font-bold uppercase tracking-wider">Suggested Questions:</span>
          <button 
            onClick={() => handleQuickQuestion("How do we prepare a patient for a CT scan?")}
            className="text-xs bg-secondary/50 hover:bg-primary/10 border border-border px-3 py-1.5 rounded-full transition-all cursor-pointer font-medium"
          >
            "How do we prepare a patient for a CT scan?"
          </button>
          <button 
            onClick={() => handleQuickQuestion("Where is our sedation policy?")}
            className="text-xs bg-secondary/50 hover:bg-primary/10 border border-border px-3 py-1.5 rounded-full transition-all cursor-pointer font-medium"
          >
            "Where is our sedation policy?"
          </button>
          <button 
            onClick={() => handleQuickQuestion("HIPAA rules for text messaging")}
            className="text-xs bg-secondary/50 hover:bg-primary/10 border border-border px-3 py-1.5 rounded-full transition-all cursor-pointer font-medium"
          >
            "HIPAA rules for text messaging"
          </button>
        </div>
      </div>

      {/* Main Panel - Filters & Results */}
      {searchResults && (
        <div className="space-y-6">
          {/* Header counts & filters */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border/50 pb-4">
            <span className="text-sm font-semibold text-muted">
              Found <strong className="text-foreground">{totalResultsCount}</strong> document matches
            </span>
            {/* Filter buttons */}
            <div className="flex items-center gap-1.5 bg-secondary/30 p-1 border border-border rounded-xl text-xs font-semibold">
              <button 
                onClick={() => setDocTypeFilter("all")}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${docTypeFilter === "all" ? "bg-card text-foreground shadow-xs" : "text-muted hover:text-foreground"}`}
              >
                All
              </button>
              <button 
                onClick={() => setDocTypeFilter("articles")}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${docTypeFilter === "articles" ? "bg-card text-foreground shadow-xs" : "text-muted hover:text-foreground"}`}
              >
                Articles
              </button>
              <button 
                onClick={() => setDocTypeFilter("policies")}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${docTypeFilter === "policies" ? "bg-card text-foreground shadow-xs" : "text-muted hover:text-foreground"}`}
              >
                Policies
              </button>
              <button 
                onClick={() => setDocTypeFilter("sops")}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${docTypeFilter === "sops" ? "bg-card text-foreground shadow-xs" : "text-muted hover:text-foreground"}`}
              >
                SOPs
              </button>
            </div>
          </div>

          {/* AI Semantic Synthesised Summary Card */}
          {aiSummary && (
            <div className="border border-primary/20 bg-primary/5 p-6 rounded-2xl relative shadow-sm">
              <div className="absolute top-4 right-4 text-[10px] bg-primary/10 border border-primary/20 text-primary px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
                <Brain className="h-3 w-3 animate-pulse" /> AI Synthesis
              </div>
              <h4 className="font-extrabold text-sm flex items-center gap-2">
                Semantic Answer Summary
              </h4>
              <div 
                className="text-xs text-slate-700 dark:text-slate-300 mt-3 leading-relaxed font-sans max-w-3xl prose prose-xs text-inherit"
                dangerouslySetInnerHTML={{ 
                  __html: aiSummary
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/\*(.*?)\*/g, '<em>$1</em>')
                }}
              />
            </div>
          )}

          {/* Results Grid */}
          <div className="space-y-4">
            {/* 1. Policies Block */}
            {(docTypeFilter === "all" || docTypeFilter === "policies") && searchResults.policies.map((doc) => (
              <div 
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className="bg-card border border-border p-5 rounded-2xl hover:border-primary/45 transition-all cursor-pointer flex justify-between items-center group card-glow"
              >
                <div className="space-y-2 flex-grow min-w-0 pr-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      Policy
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">{doc.code} v{doc.version}</span>
                    {doc.status === "EXPIRED" && (
                      <span className="text-[9px] bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 font-bold px-1.5 py-0.5 rounded">
                        Expired
                      </span>
                    )}
                  </div>
                  <h3 className="font-extrabold text-sm truncate group-hover:underline text-foreground">{doc.title}</h3>
                  <p className="text-xs text-muted truncate leading-relaxed max-w-2xl">{doc.content}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted group-hover:translate-x-1 group-hover:text-primary transition-all flex-shrink-0" />
              </div>
            ))}

            {/* 2. SOPs Block */}
            {(docTypeFilter === "all" || docTypeFilter === "sops") && searchResults.sops.map((doc) => (
              <div 
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className="bg-card border border-border p-5 rounded-2xl hover:border-primary/45 transition-all cursor-pointer flex justify-between items-center group card-glow"
              >
                <div className="space-y-2 flex-grow min-w-0 pr-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      SOP
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">{doc.code} v{doc.version}</span>
                  </div>
                  <h3 className="font-extrabold text-sm truncate group-hover:underline text-foreground">{doc.title}</h3>
                  <p className="text-xs text-muted truncate leading-relaxed max-w-2xl">{doc.content}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted group-hover:translate-x-1 group-hover:text-primary transition-all flex-shrink-0" />
              </div>
            ))}

            {/* 3. Knowledge Articles Block */}
            {(docTypeFilter === "all" || docTypeFilter === "articles") && searchResults.articles.map((doc) => (
              <div 
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className="bg-card border border-border p-5 rounded-2xl hover:border-primary/45 transition-all cursor-pointer flex justify-between items-center group card-glow"
              >
                <div className="space-y-2 flex-grow min-w-0 pr-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      Article
                    </span>
                    <span className="text-xs text-muted-foreground font-medium">{doc.category?.name}</span>
                  </div>
                  <h3 className="font-extrabold text-sm truncate group-hover:underline text-foreground">{doc.title}</h3>
                  <p className="text-xs text-muted truncate leading-relaxed max-w-2xl">
                    {doc.content.replace(/[#*`]/g, '')}
                  </p>
                  <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-semibold pt-1">
                    <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {doc.viewCount} views</span>
                    <span className="flex items-center gap-1"><ThumbsUp className="h-3 w-3" /> {doc.usefulCount} helpful</span>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-muted group-hover:translate-x-1 group-hover:text-primary transition-all flex-shrink-0" />
              </div>
            ))}

            {totalResultsCount === 0 && (
              <div className="text-center py-12 border border-dashed border-border rounded-2xl text-muted">
                <FileText className="h-8 w-8 mx-auto opacity-50 mb-2" />
                <p className="font-semibold text-sm">No matching records found.</p>
                <p className="text-xs mt-1">Try querying "CT scan" or click a suggested question.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. Slide-over Document Detail Panel (Drawer style) */}
      <div 
        className={`fixed top-0 right-0 bottom-0 w-full md:w-[600px] bg-card border-l border-border shadow-2xl z-50 flex flex-col transition-transform duration-300
          ${selectedDoc ? "translate-x-0" : "translate-x-full"}`}
      >
        {selectedDoc && (
          <>
            {/* Header */}
            <div className="p-4 border-b border-border bg-secondary/35 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {selectedDoc.code ? (
                  <span className="text-[10px] bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                    {selectedDoc.reviewDate !== undefined ? "Policy" : "SOP"}
                  </span>
                ) : (
                  <span className="text-[10px] bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                    Article
                  </span>
                )}
                <span className="text-xs font-mono text-muted-foreground">{selectedDoc.code || "KNOWLEDGE-DOC"}</span>
              </div>
              <button 
                onClick={() => setSelectedDoc(null)}
                className="p-1 hover:bg-secondary rounded-lg text-muted hover:text-foreground cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Document Content Viewport */}
            <div className="flex-grow overflow-y-auto p-6 md:p-8 font-sans">
              <h2 className="text-xl md:text-2xl font-extrabold text-foreground mb-4 leading-snug">
                {selectedDoc.title}
              </h2>

              {/* Tag chips */}
              {selectedDoc.tags && (
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {selectedDoc.tags.split(",").map((t, i) => (
                    <span key={i} className="text-[10px] font-semibold bg-secondary px-2.5 py-1 rounded-full text-secondary-foreground">
                      #{t.trim()}
                    </span>
                  ))}
                </div>
              )}

              {/* Verified Badge */}
              <div className="mb-6 text-xs bg-success/10 border border-success/20 text-success p-3.5 rounded-xl flex items-center gap-2 font-semibold">
                <ShieldCheck className="h-4.5 w-4.5 flex-shrink-0" />
                <span>Verified clinical document. Authorized for practice in CareDocs Health Group.</span>
              </div>

              {/* Body */}
              <div className="prose text-foreground max-w-none text-sm dark:prose-invert">
                {/* Parse headings and basic markdown on render */}
                <div 
                  dangerouslySetInnerHTML={{ 
                    __html: selectedDoc.content
                      // Headings
                      .replace(/### (.*?)\n/g, '<h3>$1</h3>')
                      .replace(/#### (.*?)\n/g, '<h4>$1</h4>')
                      // Bold
                      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                      // Bullet points
                      .replace(/\* (.*?)\n/g, '<li>$1</li>')
                      .replace(/<li>(.*?)<\/li>\n/g, '<li>$1</li>') // cleanup double li
                      // Paragraph breaks
                      .replace(/\n\n/g, '<p></p>')
                      .replace(/\n/g, '<br/>')
                  }} 
                />
              </div>
            </div>

            {/* Document Action Footer */}
            <div className="p-4 border-t border-border bg-secondary/20 flex justify-between items-center text-xs">
              <span className="text-muted font-medium flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> Approved Dec 2025
              </span>
              <div className="flex gap-2">
                <button className="bg-secondary hover:bg-secondary/80 px-4.5 py-2 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1">
                  <ThumbsUp className="h-3.5 w-3.5" /> Useful ({selectedDoc.usefulCount || 0})
                </button>
                <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4.5 py-2 rounded-lg font-bold transition-all cursor-pointer">
                  Export PDF
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Backdrop for Document Drawer */}
      {selectedDoc && (
        <div 
          onClick={() => setSelectedDoc(null)}
          className="fixed inset-0 bg-black/30 backdrop-blur-xs z-45"
        />
      )}
    </div>
  );
}
