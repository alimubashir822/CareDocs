"use client";

import React, { useState } from "react";
import { 
  AlertTriangle, 
  User, 
  Clock, 
  HelpCircle, 
  ArrowRight, 
  CheckCircle2, 
  BookOpen, 
  ShieldAlert, 
  UserPlus, 
  Plus,
  Sparkles,
  ClipboardList
} from "lucide-react";
import Link from "next/link";

type IncidentReport = {
  id: string;
  code: string;
  title: string;
  date: string;
  dept: string;
  description: string;
  rootCause: string;
  status: "RESOLVED" | "IN_REVIEW";
  // Workflow stepper
  workflow: {
    logged: boolean;
    rootCauseAnalyzed: boolean;
    sopUpdated: boolean;
    retrainingAssigned: boolean;
  };
  retrainCount: number;
};

export default function IncidentLearningPage() {
  const [incidents, setIncidents] = useState<IncidentReport[]>([
    {
      id: "1",
      code: "INC-2026-44",
      title: "Radiology Contrast Dye Reaction Case",
      date: "Jun 28, 2026",
      dept: "Radiology",
      description: "Patient experienced mild hives and contrast-dye allergy symptoms. Review of history showed the patient's pre-scan allergy questionnaire was not marked off.",
      rootCause: "Pre-scan contrast questionnaire checks were optional in the electronic billing step, resulting in a checklist omission.",
      status: "RESOLVED",
      workflow: {
        logged: true,
        rootCauseAnalyzed: true,
        sopUpdated: true,
        retrainingAssigned: true
      },
      retrainCount: 4
    },
    {
      id: "2",
      code: "INC-2026-41",
      title: "Pediatric Ward Wristband Verification Issue",
      date: "Jun 14, 2026",
      dept: "Pediatrics",
      description: "Patient ward handoff completed during shift transition without dual-witness signature and wristband identification checks.",
      rootCause: "Emergency override transition skipped dual-witness requirement during high patient intake surge.",
      status: "IN_REVIEW",
      workflow: {
        logged: true,
        rootCauseAnalyzed: true,
        sopUpdated: false,
        retrainingAssigned: false
      },
      retrainCount: 0
    }
  ]);

  // Form states
  const [isReporting, setIsReporting] = useState(false);
  const [title, setTitle] = useState("");
  const [dept, setDept] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !dept || !description) {
      alert("Please fill in all fields.");
      return;
    }
    const newIncident: IncidentReport = {
      id: String(incidents.length + 1),
      code: `INC-2026-${50 + incidents.length}`,
      title,
      date: "Jul 06, 2026",
      dept,
      description,
      rootCause: "AI System Generating Root Cause Analysis... Omission of standard checks logged.",
      status: "IN_REVIEW",
      workflow: {
        logged: true,
        rootCauseAnalyzed: true,
        sopUpdated: false,
        retrainingAssigned: false
      },
      retrainCount: 0
    };
    setIncidents([newIncident, ...incidents]);
    setIsReporting(false);
    setTitle("");
    setDept("");
    setDescription("");
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1 bg-red-500/10 border border-red-500/20 text-red-500 font-bold px-2.5 py-1 rounded-full text-[9px] uppercase tracking-wider mb-2 animate-pulse">
            <ShieldAlert className="h-3.5 w-3.5" /> Safety & Accountability
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Incident Learning Center</h2>
          <p className="text-muted text-sm mt-1">
            Analyze clinical incidents, isolate root causes, modify standard SOPs, and automatically retrain clinical staff to avoid future hazards.
          </p>
        </div>
        <button
          onClick={() => setIsReporting(!isReporting)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Report Safety Incident
        </button>
      </div>

      {/* Report Form */}
      {isReporting && (
        <form onSubmit={handleSubmit} className="bg-card border border-border p-6 rounded-2xl space-y-4 animate-fade-in shadow-sm">
          <h3 className="font-extrabold text-sm text-foreground">Log New Incident Report</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Incident Title / Brief</label>
              <input 
                type="text" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder="e.g. Unlabeled specimen tube in Radiology"
                className="w-full bg-secondary/20 border border-border rounded-xl px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Incident Department</label>
              <input 
                type="text" 
                value={dept} 
                onChange={(e) => setDept(e.target.value)} 
                placeholder="e.g. Radiology / Pediatrics / Dental"
                className="w-full bg-secondary/20 border border-border rounded-xl px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Incident Narrative Description</label>
              <textarea 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                placeholder="Detail the event sequence, what occurred, and immediate safety interventions completed..."
                rows={3}
                className="w-full bg-secondary/20 border border-border rounded-xl px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button 
              type="button" 
              onClick={() => setIsReporting(false)} 
              className="px-4 py-2 border border-border rounded-xl text-xs font-bold hover:bg-secondary/40 cursor-pointer"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-4 py-2 bg-primary text-primary-foreground rounded-xl text-xs font-bold hover:bg-primary/90 cursor-pointer shadow-xs"
            >
              Submit Report
            </button>
          </div>
        </form>
      )}

      {/* Incidents Listing */}
      <div className="space-y-6">
        {incidents.map((inc) => {
          const isResolved = inc.status === "RESOLVED";
          return (
            <div 
              key={inc.id} 
              className={`bg-card border p-6 rounded-2xl flex flex-col justify-between gap-6 card-glow relative
                ${isResolved ? "border-success/20 bg-success/[0.01]" : "border-amber-500/20 bg-amber-500/[0.01]"}`}
            >
              {/* Top block */}
              <div className="flex justify-between items-start flex-wrap gap-2 border-b border-border/40 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[9px] font-mono text-muted-foreground font-bold bg-secondary px-2 py-0.5 rounded border border-border/20">{inc.code}</span>
                    <span className="text-[9px] bg-secondary px-2.5 py-0.5 rounded-full text-secondary-foreground font-semibold">
                      {inc.dept}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-semibold flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {inc.date}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-base text-foreground leading-snug">{inc.title}</h3>
                </div>

                {isResolved ? (
                  <span className="text-[9px] bg-success/15 border border-success/30 text-success font-bold px-2.5 py-1 rounded uppercase tracking-wider flex items-center gap-0.5">
                    <CheckCircle2 className="h-3.5 w-3.5 animate-pulse" /> Resolved
                  </span>
                ) : (
                  <span className="text-[9px] bg-amber-500/10 border border-amber-500/20 text-amber-500 font-bold px-2.5 py-1 rounded uppercase tracking-wider animate-pulse">
                    In Review
                  </span>
                )}
              </div>

              {/* Narrative & AI Root cause analysis */}
              <div className="grid md:grid-cols-2 gap-6 text-xs leading-relaxed font-semibold">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Incident Narrative</span>
                  <p className="text-muted-foreground bg-secondary/15 border border-border/20 p-3.5 rounded-xl">
                    {inc.description}
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5 text-primary animate-pulse" />
                    <span className="text-[10px] font-bold text-muted uppercase tracking-wider">AI Root Cause Diagnosis</span>
                  </div>
                  <p className="text-foreground bg-primary/5 border border-primary/20 p-3.5 rounded-xl">
                    {inc.rootCause}
                  </p>
                </div>
              </div>

              {/* Workflow visualization stepper */}
              <div className="space-y-2 border-t border-border/40 pt-4">
                <span className="text-[9px] font-extrabold text-muted uppercase tracking-wider block">Incident Corrective Action Workflow</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[10px] font-extrabold select-none">
                  {[
                    { label: "1. Incident Logged", val: inc.workflow.logged },
                    { label: "2. Root-Cause Isolated", val: inc.workflow.rootCauseAnalyzed },
                    { label: "3. SOP Protocol Updated", val: inc.workflow.sopUpdated },
                    { label: "4. Staff Retraining Assigned", val: inc.workflow.retrainingAssigned }
                  ].map((step, i) => (
                    <div 
                      key={i} 
                      className={`p-3 rounded-xl border flex items-center justify-between gap-2
                        ${step.val 
                          ? "bg-success/10 border-success/35 text-success" 
                          : "bg-secondary/20 border-border/60 text-muted-foreground"}`}
                    >
                      <span>{step.label}</span>
                      {step.val ? (
                        <CheckCircle2 className="h-4.5 w-4.5 text-success flex-shrink-0" />
                      ) : (
                        <HelpCircle className="h-4.5 w-4.5 text-muted flex-shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action alert box for retraining */}
              {inc.workflow.retrainingAssigned && (
                <div className="bg-success/5 border border-success/20 p-4 rounded-xl flex items-center justify-between text-xs flex-wrap gap-4 font-semibold">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-success animate-pulse" />
                    <span>Compliance Action: **{inc.retrainCount} employees** successfully reassigned retraining refresher paths.</span>
                  </div>
                  <Link 
                    href="/dashboard/learning" 
                    className="text-[10px] bg-success/10 hover:bg-success/20 text-success border border-success/30 px-3.5 py-1.5 rounded-lg font-bold transition-all inline-flex items-center gap-1"
                  >
                    View Retraining status <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
