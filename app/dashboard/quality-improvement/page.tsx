"use client";

import React, { useState } from "react";
import { 
  TrendingUp, 
  User, 
  Clock, 
  ShieldCheck, 
  BookOpen, 
  Plus, 
  ChevronRight, 
  CheckCircle,
  BarChart,
  Award,
  Sparkles
} from "lucide-react";
import Link from "next/link";

type QIInitiative = {
  id: string;
  title: string;
  objective: string;
  owner: string;
  metricLabel: string;
  metricValue: string;
  progress: number;
  status: "ACTIVE" | "COMPLETED";
  startDate: string;
  endDate: string;
  linkedPolicy: { title: string; href: string };
  linkedCourse: { title: string; href: string };
};

export default function QualityImprovementPage() {
  const [initiatives, setInitiatives] = useState<QIInitiative[]>([
    {
      id: "1",
      title: "Radiology Sedation Safety Initiative",
      objective: "Achieve 100% adherence to active continuous vitals monitoring for pediatric and contrast patients during sedation scans.",
      owner: "Dr. Sarah Jenkins (Chief Radiologist)",
      metricLabel: "Vitals Monitoring Audit Rate",
      metricValue: "96.4%",
      progress: 96.4,
      status: "ACTIVE",
      startDate: "Jan 15, 2026",
      endDate: "Aug 30, 2026",
      linkedPolicy: { title: "POL-RAD-04: Clinical Sedation & Continuous Monitoring", href: "/dashboard/policies" },
      linkedCourse: { title: "Course: Radiology Sedation Certification", href: "/dashboard/learning" }
    },
    {
      id: "2",
      title: "Infection Control Hand Hygiene Audit",
      objective: "Maintain zero secondary hospital-acquired infections in ICU and Pediatric wards via strict hand sanitization scrubs.",
      owner: "Nurse Emily Taylor (ICU MSN)",
      metricLabel: "Scrub Adherence Compliance",
      metricValue: "98.2%",
      progress: 98.2,
      status: "ACTIVE",
      startDate: "Feb 01, 2026",
      endDate: "Dec 30, 2026",
      linkedPolicy: { title: "SOP-PED-09: Pediatric Radiation Protection Guide", href: "/dashboard/policies" },
      linkedCourse: { title: "Course: Pediatric Infection Mitigation", href: "/dashboard/learning" }
    },
    {
      id: "3",
      title: "HIPAA Patient Secure Communication Audit",
      objective: "Transition all patient health summaries and checkups to the CareDocs encrypted portal, removing unsecure text communications.",
      owner: "John Doe (Compliance Officer)",
      metricLabel: "Encrypted Portal Share Audit",
      metricValue: "100%",
      progress: 100,
      status: "COMPLETED",
      startDate: "Mar 01, 2026",
      endDate: "Jun 01, 2026",
      linkedPolicy: { title: "POL-HIPAA-09: Secure Electronic Communication Standards", href: "/dashboard/policies" },
      linkedCourse: { title: "Course: HIPAA Security Standards Training", href: "/dashboard/learning" }
    }
  ]);

  // Form states
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [objective, setObjective] = useState("");
  const [owner, setOwner] = useState("");
  const [metricLabel, setMetricLabel] = useState("");
  const [metricValue, setMetricValue] = useState("");
  const [progress, setProgress] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !objective || !owner || !metricLabel || !metricValue) {
      alert("Please fill in all fields.");
      return;
    }
    const newInitiative: QIInitiative = {
      id: String(initiatives.length + 1),
      title,
      objective,
      owner,
      metricLabel,
      metricValue,
      progress: Number(progress) || 0,
      status: "ACTIVE",
      startDate: "Jul 06, 2026",
      endDate: "Dec 31, 2026",
      linkedPolicy: { title: "POL-COMP-88: Patient Health Information Access", href: "/dashboard/policies" },
      linkedCourse: { title: "Course: General Compliance Training", href: "/dashboard/learning" }
    };
    setInitiatives([newInitiative, ...initiatives]);
    setIsAdding(false);
    setTitle("");
    setObjective("");
    setOwner("");
    setMetricLabel("");
    setMetricValue("");
    setProgress(0);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1 bg-primary/10 border border-primary/20 text-primary font-bold px-2.5 py-1 rounded-full text-[9px] uppercase tracking-wider mb-2">
            <Sparkles className="h-3.5 w-3.5" /> Performance & Clinical Auditing
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight font-sans">Quality Improvement (QI) Hub</h2>
          <p className="text-muted text-sm mt-1">
            Track and measure clinical quality initiatives, linked to approved organizational policies, SOPs, and training pathways.
          </p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Start QI Initiative
        </button>
      </div>

      {/* Add Form */}
      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-card border border-border p-6 rounded-2xl space-y-4 animate-fade-in shadow-sm">
          <h3 className="font-extrabold text-sm text-foreground">Launch New QI Initiative</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Initiative Title</label>
              <input 
                type="text" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder="e.g. Emergency Airway Intubation Standard Audit"
                className="w-full bg-secondary/20 border border-border rounded-xl px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Initiative Owner / Department</label>
              <input 
                type="text" 
                value={owner} 
                onChange={(e) => setOwner(e.target.value)} 
                placeholder="e.g. Dr. Robert Chen (Radiology)"
                className="w-full bg-secondary/20 border border-border rounded-xl px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Quality Objective / Target</label>
              <textarea 
                value={objective} 
                onChange={(e) => setObjective(e.target.value)} 
                placeholder="Describe the clinical outcomes or safety standard target..."
                rows={2}
                className="w-full bg-secondary/20 border border-border rounded-xl px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Metric Label Name</label>
              <input 
                type="text" 
                value={metricLabel} 
                onChange={(e) => setMetricLabel(e.target.value)} 
                placeholder="e.g. Correct Dosing Rate"
                className="w-full bg-secondary/20 border border-border rounded-xl px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Current Value (%)</label>
              <input 
                type="text" 
                value={metricValue} 
                onChange={(e) => setMetricValue(e.target.value)} 
                placeholder="e.g. 95%"
                className="w-full bg-secondary/20 border border-border rounded-xl px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Progress Bar Metric (%)</label>
              <input 
                type="number" 
                value={progress} 
                onChange={(e) => setProgress(Number(e.target.value))} 
                placeholder="e.g. 95"
                className="w-full bg-secondary/20 border border-border rounded-xl px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <button 
              type="button" 
              onClick={() => setIsAdding(false)} 
              className="px-4 py-2 border border-border rounded-xl text-xs font-bold hover:bg-secondary/40 cursor-pointer"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-4 py-2 bg-primary text-primary-foreground rounded-xl text-xs font-bold hover:bg-primary/90 cursor-pointer shadow-xs"
            >
              Submit Initiative
            </button>
          </div>
        </form>
      )}

      {/* Initiatives grid */}
      <div className="space-y-6">
        {initiatives.map((init) => {
          const isCompleted = init.status === "COMPLETED";
          return (
            <div 
              key={init.id} 
              className={`bg-card border p-6 rounded-2xl flex flex-col justify-between gap-6 card-glow relative
                ${isCompleted ? "border-success/20 bg-success/[0.01]" : "border-border"}`}
            >
              {/* Header block */}
              <div className="flex justify-between items-start flex-wrap gap-2 border-b border-border/40 pb-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    {isCompleted ? (
                      <span className="text-[9px] bg-success/15 border border-success/30 text-success font-bold px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-0.5">
                        <CheckCircle className="h-3 w-3" /> Completed
                      </span>
                    ) : (
                      <span className="text-[9px] bg-primary/10 border border-primary/20 text-primary font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                        Active Initiative
                      </span>
                    )}
                    <span className="text-[10px] text-muted-foreground font-semibold flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {init.startDate} – {init.endDate}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-base text-foreground leading-snug">{init.title}</h3>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-muted uppercase font-bold block">{init.metricLabel}</span>
                  <span className="text-2xl font-extrabold text-primary">{init.metricValue}</span>
                </div>
              </div>

              {/* Description & Objective */}
              <div className="space-y-3">
                <p className="text-xs text-muted-foreground leading-relaxed font-semibold">
                  {init.objective}
                </p>
                <div className="flex items-center gap-1.5 text-[10px] text-muted font-bold">
                  <User className="h-4 w-4 text-primary" /> Owner: <span className="text-foreground font-extrabold">{init.owner}</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold text-muted uppercase">
                  <span>Adherence progress</span>
                  <span>{init.progress}% Target</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2.5 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 
                      ${isCompleted ? "bg-success" : "bg-primary animate-pulse"}`} 
                    style={{ width: `${init.progress}%` }} 
                  />
                </div>
              </div>

              {/* Linked Knowledge Graph resources */}
              <div className="bg-secondary/40 p-4.5 rounded-2xl border border-border/40 grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] font-extrabold text-muted uppercase tracking-wider block">Linked Policy Governance</span>
                  <Link 
                    href={init.linkedPolicy.href} 
                    className="text-xs font-bold text-foreground hover:text-primary transition-all flex items-center justify-between group bg-card p-2.5 rounded-xl border border-border/30"
                  >
                    <span className="truncate flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-primary flex-shrink-0" /> {init.linkedPolicy.title}</span>
                    <ChevronRight className="h-4 w-4 text-muted group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-extrabold text-muted uppercase tracking-wider block">Linked Staff Training</span>
                  <Link 
                    href={init.linkedCourse.href} 
                    className="text-xs font-bold text-foreground hover:text-primary transition-all flex items-center justify-between group bg-card p-2.5 rounded-xl border border-border/30"
                  >
                    <span className="truncate flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-primary flex-shrink-0" /> {init.linkedCourse.title}</span>
                    <ChevronRight className="h-4 w-4 text-muted group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
