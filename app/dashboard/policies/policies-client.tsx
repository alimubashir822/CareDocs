"use client";

import React, { useState, useTransition } from "react";
import { createSopAction, createPolicyAction } from "../../../lib/document-actions";
import { SessionUser } from "../../../lib/auth-actions";
import { 
  ShieldCheck, 
  FileText, 
  Plus, 
  ArrowRight,
  Clock,
  User,
  AlertTriangle,
  CheckCircle2,
  Building,
  History,
  CheckCircle,
  FileEdit,
  X,
  Brain,
  Check
} from "lucide-react";

type DepartmentItem = {
  id: string;
  name: string;
};

type DocumentItem = {
  id: string;
  title: string;
  code: string;
  version: string;
  content: string;
  status: string;
  updatedAt: Date;
  department?: { name: string } | null;
  creator?: { name: string };
  reviewDate?: Date;
};

type PoliciesClientProps = {
  user: SessionUser;
  initialPolicies: any[];
  initialSops: any[];
  departments: DepartmentItem[];
};

export default function PoliciesClient({ 
  user, 
  initialPolicies, 
  initialSops, 
  departments 
}: PoliciesClientProps) {
  const [activeTab, setActiveTab] = useState<"policies" | "sops" | "create">("policies");
  
  // Local list states for instant rendering
  const [policies, setPolicies] = useState<DocumentItem[]>(
    initialPolicies.map(p => ({ ...p, updatedAt: new Date(p.updatedAt), reviewDate: p.reviewDate ? new Date(p.reviewDate) : undefined }))
  );
  const [sops, setSops] = useState<DocumentItem[]>(
    initialSops.map(s => ({ ...s, updatedAt: new Date(s.updatedAt) }))
  );

  // Form states
  const [docType, setDocType] = useState<"sop" | "policy">("sop");
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [version, setVersion] = useState("1.0");
  const [content, setContent] = useState("");
  const [selectedDeptId, setSelectedDeptId] = useState("");
  const [reviewMonths, setReviewMonths] = useState(6);
  
  // Status message states
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);
  const [drawerTab, setDrawerTab] = useState<"content" | "impact" | "timeline">("content");
  
  const handleSelectDoc = (doc: DocumentItem) => {
    setSelectedDoc(doc);
    setDrawerTab("content");
  };
  
  const [isPending, startTransition] = useTransition();

  const handleCreateDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !code || !content) {
      setErrorMsg("Please fill in all required fields (Title, Code, Content).");
      return;
    }

    setErrorMsg(null);
    setSuccessMsg(null);

    startTransition(async () => {
      if (docType === "sop") {
        const res = await createSopAction({
          title,
          code,
          version,
          content,
          departmentId: selectedDeptId || null,
        });

        if (res.error) {
          setErrorMsg(res.error);
        } else if (res.sop) {
          setSuccessMsg(`SOP ${code} created successfully! It is now indexed for AI search.`);
          // Append to local list
          const newSop: DocumentItem = {
            id: res.sop.id,
            title: res.sop.title,
            code: res.sop.code,
            version: res.sop.version,
            content: res.sop.content,
            status: res.sop.status,
            updatedAt: new Date(res.sop.updatedAt),
            department: departments.find(d => d.id === (selectedDeptId || user.departmentId)),
            creator: { name: user.name }
          };
          setSops(prev => [newSop, ...prev]);
          resetForm();
          setActiveTab("sops");
        }
      } else {
        const res = await createPolicyAction({
          title,
          code,
          version,
          content,
          departmentId: selectedDeptId || null,
          reviewMonths,
        });

        if (res.error) {
          setErrorMsg(res.error);
        } else if (res.policy) {
          setSuccessMsg(`Policy ${code} created and approved successfully! It is now active.`);
          // Append to local list
          const newPolicy: DocumentItem = {
            id: res.policy.id,
            title: res.policy.title,
            code: res.policy.code,
            version: res.policy.version,
            content: res.policy.content,
            status: res.policy.status,
            reviewDate: new Date(res.policy.reviewDate),
            updatedAt: new Date(res.policy.updatedAt),
            department: departments.find(d => d.id === (selectedDeptId || user.departmentId)),
            creator: { name: user.name }
          };
          setPolicies(prev => [newPolicy, ...prev]);
          resetForm();
          setActiveTab("policies");
        }
      }
    });
  };

  const resetForm = () => {
    setTitle("");
    setCode("");
    setVersion("1.0");
    setContent("");
    setSelectedDeptId("");
    setReviewMonths(6);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">Policies & SOP Hub</h2>
          <p className="text-muted text-sm mt-1">
            Author, version, and review operational procedures and safety compliance policies.
          </p>
        </div>
        <button
          onClick={() => setActiveTab("create")}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> SOP / Policy Builder
        </button>
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-border/60">
        <button
          onClick={() => { setActiveTab("policies"); setSuccessMsg(null); setErrorMsg(null); }}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5
            ${activeTab === "policies" ? "border-primary text-primary" : "border-transparent text-muted hover:text-foreground"}`}
        >
          <ShieldCheck className="h-4.5 w-4.5" />
          Active Policies ({policies.length})
        </button>
        <button
          onClick={() => { setActiveTab("sops"); setSuccessMsg(null); setErrorMsg(null); }}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5
            ${activeTab === "sops" ? "border-primary text-primary" : "border-transparent text-muted hover:text-foreground"}`}
        >
          <FileText className="h-4.5 w-4.5" />
          Operating Procedures (SOPs) ({sops.length})
        </button>
        <button
          onClick={() => { setActiveTab("create"); setSuccessMsg(null); setErrorMsg(null); }}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5
            ${activeTab === "create" ? "border-primary text-primary" : "border-transparent text-muted hover:text-foreground"}`}
        >
          <FileEdit className="h-4.5 w-4.5" />
          Authoring Workspace
        </button>
      </div>

      {/* Success/Error Alerts */}
      {successMsg && (
        <div className="p-4 bg-success/10 border border-success/20 text-success text-sm rounded-xl flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5" />
          {successMsg}
        </div>
      )}
      {errorMsg && (
        <div className="p-4 bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-xl flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          {errorMsg}
        </div>
      )}

      {/* View 1: Policies List */}
      {activeTab === "policies" && (
        <div className="space-y-4 animate-fade-in">
          {policies.map((policy) => {
            const isExpired = policy.status === "EXPIRED";
            return (
              <div
                key={policy.id}
                onClick={() => handleSelectDoc(policy)}
                className={`bg-card border p-5 rounded-2xl cursor-pointer hover:border-primary/40 transition-all flex flex-col sm:flex-row justify-between sm:items-center gap-4 card-glow
                  \${isExpired ? "border-red-500/20 bg-red-500/[0.01]" : "border-border"}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[9px] bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      Policy
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">{policy.code}</span>
                    <span className="text-[10px] bg-secondary px-2 py-0.5 rounded-full text-secondary-foreground">
                      {policy.department?.name || "General"}
                    </span>
                    <span className="text-[10px] text-muted font-medium">v{policy.version}</span>
                  </div>
                  <h3 className="font-extrabold text-sm text-foreground">{policy.title}</h3>
                  <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-semibold pt-1">
                    <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> Author: {policy.creator?.name}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> Updated: {policy.updatedAt.toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  {isExpired ? (
                    <div className="text-right">
                      <div className="text-[9px] bg-red-500/10 border border-red-500/20 text-red-500 font-extrabold px-2 py-0.5 rounded inline-flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3" /> EXPIRED
                      </div>
                      <div className="text-[9px] text-red-500 font-semibold mt-1">Review overdue!</div>
                    </div>
                  ) : (
                    <div className="text-right">
                      <div className="text-[9px] bg-success/15 border border-success/30 text-success font-extrabold px-2 py-0.5 rounded inline-flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" /> ACTIVE
                      </div>
                      <div className="text-[9px] text-muted font-medium mt-1">
                        Review: {policy.reviewDate?.toLocaleDateString()}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* View 2: SOPs List */}
      {activeTab === "sops" && (
        <div className="space-y-4 animate-fade-in">
          {sops.map((sop) => (
            <div
              key={sop.id}
              onClick={() => handleSelectDoc(sop)}
              className="bg-card border border-border p-5 rounded-2xl cursor-pointer hover:border-primary/40 transition-all flex justify-between items-center group card-glow"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    SOP
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">{sop.code}</span>
                  <span className="text-[10px] bg-secondary px-2 py-0.5 rounded-full text-secondary-foreground">
                    {sop.department?.name || "General"}
                  </span>
                </div>
                <h3 className="font-extrabold text-sm text-foreground group-hover:underline">{sop.title}</h3>
                <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-semibold pt-1">
                  <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> Creator: {sop.creator?.name}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> Written: {sop.updatedAt.toLocaleDateString()}</span>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </div>
          ))}
        </div>
      )}

      {/* View 3: SOP & Policy Builder Form */}
      {activeTab === "create" && (
        <div className="bg-card border border-border p-6 md:p-8 rounded-2xl animate-fade-in">
          <form onSubmit={handleCreateDocument} className="space-y-6">
            <h3 className="font-extrabold text-base border-b border-border/60 pb-3 flex items-center gap-2">
              <FileEdit className="h-5 w-5 text-primary" /> Document Authoring Workspace
            </h3>

            {/* Document type toggle */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setDocType("sop")}
                className={`py-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex flex-col items-center gap-1
                  ${docType === "sop" 
                    ? "bg-teal-500/10 border-teal-500 text-teal-600" 
                    : "bg-secondary/10 hover:bg-secondary/30 border-border text-muted-foreground"}`}
              >
                <FileText className="h-5 w-5" />
                Standard Operating Procedure (SOP)
              </button>
              <button
                type="button"
                onClick={() => setDocType("policy")}
                className={`py-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex flex-col items-center gap-1
                  ${docType === "policy" 
                    ? "bg-purple-500/10 border-purple-500 text-purple-600" 
                    : "bg-secondary/10 hover:bg-secondary/30 border-border text-muted-foreground"}`}
              >
                <ShieldCheck className="h-5 w-5" />
                Clinical Compliance Policy
              </button>
            </div>

            {/* Row 1 */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                  Document Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Standard Protocol for Radiology Sedation Monitoring"
                  className="w-full bg-secondary/20 border border-border rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                  Code ID *
                </label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="e.g. SOP-RAD-09"
                  className="w-full bg-secondary/20 border border-border rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-mono"
                />
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                  Assigned Department
                </label>
                <select
                  value={selectedDeptId}
                  onChange={(e) => setSelectedDeptId(e.target.value)}
                  className="w-full bg-secondary/20 border border-border rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all text-slate-700 dark:text-slate-300"
                >
                  <option value="">Select Department (Default: User's Dept)</option>
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                  Initial Version
                </label>
                <input
                  type="text"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  placeholder="1.0"
                  className="w-full bg-secondary/20 border border-border rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-mono"
                />
              </div>

              {/* Policy-specific setting */}
              {docType === "policy" && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                    Review Interval (Months)
                  </label>
                  <select
                    value={reviewMonths}
                    onChange={(e) => setReviewMonths(Number(e.target.value))}
                    className="w-full bg-secondary/20 border border-border rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all text-slate-700 dark:text-slate-300"
                  >
                    <option value={3}>3 Months (High Priority)</option>
                    <option value={6}>6 Months (Standard)</option>
                    <option value={12}>12 Months (Annual)</option>
                  </select>
                </div>
              )}
            </div>

            {/* Content Textarea */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                Document Body Content *
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="1. Perform hand hygiene... 2. Inspect veins... Write out clinical steps or policies."
                rows={10}
                className="w-full bg-secondary/20 border border-border rounded-xl p-4 text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-mono leading-relaxed"
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border/60">
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-3 border border-border rounded-xl text-xs font-bold text-muted hover:text-foreground hover:bg-secondary/20 transition-all cursor-pointer"
              >
                Reset Form
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-xl text-xs font-bold transition-all disabled:opacity-75 shadow-sm hover:shadow-md cursor-pointer"
              >
                {isPending ? "Saving..." : `Publish ${docType.toUpperCase()}`}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 4. Slide-over Document Detail Drawer */}
      <div 
        className={`fixed top-0 right-0 bottom-0 w-full md:w-[600px] bg-card border-l border-border shadow-2xl z-50 flex flex-col transition-transform duration-300
          ${selectedDoc ? "translate-x-0" : "translate-x-full"}`}
      >
        {selectedDoc && (
          <>
            {/* Header */}
            <div className="p-4 border-b border-border bg-secondary/35 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {selectedDoc.reviewDate !== undefined ? (
                  <span className="text-[10px] bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                    Policy
                  </span>
                ) : (
                  <span className="text-[10px] bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                    SOP
                  </span>
                )}
                <span className="text-xs font-mono text-muted-foreground">{selectedDoc.code}</span>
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
              <h2 className="text-xl md:text-2xl font-extrabold text-foreground mb-3 leading-snug">
                {selectedDoc.title}
              </h2>

              <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-semibold mb-4">
                <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> Author: {selectedDoc.creator?.name || "Dr. Sarah Jenkins"}</span>
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> Date: {selectedDoc.updatedAt.toLocaleDateString()}</span>
              </div>

              {/* Policy Lifecycle Stepper */}
              <div className="mb-6 p-4 bg-secondary/20 rounded-2xl border border-border/40 select-none overflow-x-auto scrollbar-none">
                <span className="text-[9px] font-extrabold text-muted uppercase tracking-wider block mb-3">Document Lifecycle Status</span>
                <div className="flex items-center justify-between gap-3 text-[9px] font-bold min-w-[420px]">
                  {[
                    { label: "Draft", status: "complete" },
                    { label: "Clinical Review", status: "complete" },
                    { label: "Legal Review", status: "complete" },
                    { label: "Approved", status: "complete" },
                    { label: "Published", status: "active" }
                  ].map((step, idx, arr) => (
                    <React.Fragment key={idx}>
                      <div className="flex flex-col items-center gap-1 flex-shrink-0">
                        <div className={`h-5 w-5 rounded-full flex items-center justify-center border font-bold text-[9px]
                          ${step.status === "complete" 
                            ? "bg-primary/20 border-primary text-primary" 
                            : "bg-primary text-primary-foreground border-primary animate-pulse"}`}
                        >
                          {step.status === "complete" ? "✓" : idx + 1}
                        </div>
                        <span className={step.status === "active" ? "text-primary" : "text-muted-foreground"}>
                          {step.label}
                        </span>
                      </div>
                      {idx < arr.length - 1 && (
                        <div className="flex-1 h-0.5 bg-primary/20 mx-2 -mt-4 min-w-[20px]" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Drawer Tabs */}
              <div className="flex border-b border-border/40 text-xs font-bold mb-6 bg-secondary/15 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setDrawerTab("content")}
                  className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${drawerTab === "content" ? "bg-card text-foreground shadow-xs" : "text-muted hover:text-foreground"}`}
                >
                  Document Content
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerTab("impact")}
                  className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${drawerTab === "impact" ? "bg-card text-foreground shadow-xs" : "text-muted hover:text-foreground"}`}
                >
                  AI Impact Analysis
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerTab("timeline")}
                  className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${drawerTab === "timeline" ? "bg-card text-foreground shadow-xs" : "text-muted hover:text-foreground"}`}
                >
                  Knowledge Timeline
                </button>
              </div>

              {/* Tab Content 1: Document Content */}
              {drawerTab === "content" && (
                <div className="space-y-4">
                  {selectedDoc.status === "EXPIRED" && (
                    <div className="mb-6 text-xs bg-red-500/10 border border-red-500/20 text-red-500 p-3.5 rounded-xl flex items-start gap-2 font-bold">
                      <AlertTriangle className="h-4.5 w-4.5 flex-shrink-0 mt-0.5 animate-bounce" />
                      <div>
                        <div>Regulatory Review Required</div>
                        <p className="font-normal text-[10px] text-muted-foreground mt-0.5">
                          This policy expired on {selectedDoc.reviewDate?.toLocaleDateString()}. Continuing use of expired protocols is a compliance hazard.
                        </p>
                      </div>
                    </div>
                  )}

                  {selectedDoc.status === "ACTIVE" && (
                    <div className="mb-6 text-xs bg-success/10 border border-success/20 text-success p-3.5 rounded-xl flex items-center gap-2 font-semibold">
                      <CheckCircle className="h-4.5 w-4.5 flex-shrink-0" />
                      <span>Approved protocol. Authorized for patient workflows.</span>
                    </div>
                  )}

                  {/* Body */}
                  <div className="prose text-foreground max-w-none text-xs dark:prose-invert">
                    <div 
                      dangerouslySetInnerHTML={{ 
                        __html: selectedDoc.content
                          // Parse basic numbers in list
                          .replace(/1. (.*?)\n/g, '<li>$1</li>')
                          .replace(/2. (.*?)\n/g, '<li>$1</li>')
                          .replace(/3. (.*?)\n/g, '<li>$1</li>')
                          .replace(/4. (.*?)\n/g, '<li>$1</li>')
                          .replace(/5. (.*?)\n/g, '<li>$1</li>')
                          .replace(/\n\n/g, '<p></p>')
                          .replace(/\n/g, '<br/>')
                      }} 
                    />
                  </div>
                </div>
              )}

              {/* Tab Content 2: AI Impact Analysis */}
              {drawerTab === "impact" && (
                <div className="space-y-6 animate-fade-in text-xs">
                  <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl flex items-start gap-2.5">
                    <Brain className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-foreground">AI Policy Impact Mapping</h4>
                      <p className="text-[10px] text-stone-400 mt-0.5 leading-relaxed">
                        When this clinical document is updated or modified, CareDocs AI automatically identifies dependent checklists, SOPs, active courses, and retrainees.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-2">
                    {/* SOP impact */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Affected SOP Procedures (2)</span>
                      <div className="space-y-1.5">
                        <div className="p-3 bg-secondary/35 rounded-xl border border-border flex justify-between items-center font-semibold">
                          <span>SOP-CLIN-01: Contrast IV Insertion</span>
                          <span className="text-[9px] bg-amber-500/10 border border-amber-500/20 text-amber-600 px-2 py-0.5 rounded">Requires Update</span>
                        </div>
                        <div className="p-3 bg-secondary/35 rounded-xl border border-border flex justify-between items-center font-semibold">
                          <span>SOP-SAN-14: Radiology Room Sanitization</span>
                          <span className="text-[9px] bg-success/15 border border-success/30 text-success px-2 py-0.5 rounded">Compatible</span>
                        </div>
                      </div>
                    </div>

                    {/* Onboarding / Training courses impact */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Affected Learning Courses (1)</span>
                      <div className="p-3 bg-secondary/35 rounded-xl border border-border flex justify-between items-center font-semibold">
                        <span>Radiology Sedation & Continuous Monitoring</span>
                        <span className="text-[9px] bg-amber-500/10 border border-amber-500/20 text-amber-600 px-2 py-0.5 rounded">Quiz Update Required</span>
                      </div>
                    </div>

                    {/* Patient Guides impact */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Outdated Patient Education Handouts (1)</span>
                      <div className="p-3 bg-secondary/35 rounded-xl border border-border flex justify-between items-center font-semibold">
                        <span>Preparing for Your Contrast CT Scan Guide (Spanish)</span>
                        <span className="text-[9px] bg-red-500/10 border border-red-500/20 text-red-500 px-2 py-0.5 rounded">Outdated Handout</span>
                      </div>
                    </div>

                    {/* Staff retraining required */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Retraining Required (4 Employees)</span>
                      <div className="p-3.5 bg-red-500/5 border border-red-500/15 rounded-xl text-[10px] text-red-750 dark:text-red-400 font-semibold leading-relaxed">
                        ⚠️ Re-authorization is mandatory for: **Dr. Sarah Jenkins, Dr. Robert Chen, Nurse Emily Taylor, John Doe**. 
                        Retraining will trigger automatically upon publishing modifications.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab Content 3: Knowledge Timeline */}
              {drawerTab === "timeline" && (
                <div className="space-y-6 animate-fade-in text-xs pl-4 relative border-l border-border/80 ml-2 pt-2">
                  <div className="relative">
                    <div className="absolute -left-6.5 top-1 h-5 w-5 rounded-full bg-success flex items-center justify-center text-white border-4 border-card">
                      <CheckCircle className="h-3 w-3" />
                    </div>
                    <div>
                      <div className="font-bold text-foreground">Policy Created</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">POL-RAD-04 v1.0 compiled by Dr. Sarah Jenkins.</div>
                      <div className="text-[9px] text-muted font-mono mt-1">Dec 12, 2025</div>
                    </div>
                  </div>

                  <div className="relative mt-8">
                    <div className="absolute -left-6.5 top-1 h-5 w-5 rounded-full bg-success flex items-center justify-center text-white border-4 border-card">
                      <CheckCircle className="h-3 w-3" />
                    </div>
                    <div>
                      <div className="font-bold text-foreground">Staff Training Course Synced</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">Radiology Sedation Lesson updated with monitoring intervals.</div>
                      <div className="text-[9px] text-muted font-mono mt-1">Jan 05, 2026</div>
                    </div>
                  </div>

                  <div className="relative mt-8">
                    <div className="absolute -left-6.5 top-1 h-5 w-5 rounded-full bg-success flex items-center justify-center text-white border-4 border-card">
                      <CheckCircle className="h-3 w-3" />
                    </div>
                    <div>
                      <div className="font-bold text-foreground">Staff Assessment Completed</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">14 Radiology nurses completed the certification quiz.</div>
                      <div className="text-[9px] text-muted font-mono mt-1">Feb 14, 2026</div>
                    </div>
                  </div>

                  <div className="relative mt-8">
                    <div className="absolute -left-6.5 top-1 h-5 w-5 rounded-full bg-success flex items-center justify-center text-white border-4 border-card">
                      <CheckCircle className="h-3 w-3" />
                    </div>
                    <div>
                      <div className="font-bold text-foreground">SOP Revision v2.1 Published</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">Revised by Dr. Robert Chen (sedation RN staffing requirements updated).</div>
                      <div className="text-[9px] text-muted font-mono mt-1">May 18, 2026</div>
                    </div>
                  </div>

                  <div className="relative mt-8">
                    <div className="absolute -left-6.5 top-1 h-5 w-5 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center text-primary border-4 border-card">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                    </div>
                    <div>
                      <div className="font-bold text-primary">Compliance Audit Active</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">Next external regulatory checklist is pending.</div>
                      <div className="text-[9px] text-muted font-mono mt-1">Pending Check</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Document Action Footer */}
            <div className="p-4 border-t border-border bg-secondary/20 flex justify-between items-center text-xs">
              <span className="text-muted font-medium flex items-center gap-1">
                <History className="h-3.5 w-3.5" /> Version {selectedDoc.version}
              </span>
              <div className="flex gap-2">
                <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4.5 py-2 rounded-lg font-bold transition-all cursor-pointer">
                  Export PDF
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Backdrop */}
      {selectedDoc && (
        <div 
          onClick={() => setSelectedDoc(null)}
          className="fixed inset-0 bg-black/30 backdrop-blur-xs z-45"
        />
      )}
    </div>
  );
}
