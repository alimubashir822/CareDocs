"use client";

import React, { useState } from "react";
import Link from "next/link";
import DashboardCharts from "../../components/dashboard-charts";
import { SessionUser } from "../../lib/auth-actions";
import { 
  ShieldCheck, 
  FileText, 
  BookOpen, 
  Search, 
  AlertTriangle, 
  CheckCircle,
  Plus,
  ArrowRight,
  TrendingUp,
  BrainCircuit,
  Award,
  Calendar,
  Clock,
  Sparkles,
  ClipboardList,
  Flame,
  CheckSquare
} from "lucide-react";

type DashboardClientProps = {
  user: SessionUser;
  policyCount: number;
  sopCount: number;
  courseCount: number;
  articleCount: number;
  expiredPolicies: any[];
};

type Appointment = {
  id: string;
  time: string;
  patientName: string;
  procedure: string;
  department: string;
  // Contextual recommendations
  guides: { title: string; link: string; code?: string }[];
  infection: string;
  equipment: string[];
  emergency: string;
};

export default function DashboardClient({ 
  user, 
  policyCount, 
  sopCount, 
  courseCount, 
  articleCount, 
  expiredPolicies 
}: DashboardClientProps) {
  
  // Interactive patient schedule data
  const appointments: Appointment[] = [
    {
      id: "1",
      time: "09:00 AM",
      patientName: "John Smith",
      procedure: "Contrast CT Scan (Abdomen)",
      department: "Radiology",
      guides: [
        { title: "SOP-CLIN-01: Patient Contrast IV Insertion Protocol", link: "/dashboard/policies" },
        { title: "POL-RAD-04: Clinical Sedation Policy for Scans", link: "/dashboard/policies" },
        { title: "Patient Guide: Preparing for your Contrast CT Scan", link: "/dashboard/patient-education" }
      ],
      infection: "SOP-SAN-14: Radiology Imaging Room Sanitization guidelines (pre-scan wipe down).",
      equipment: ["20-Gauge Angiocath IV set", "Contrast injector syringe A-2", "Saline flush syringe 10mL"],
      emergency: "POL-RAD-04 Section 3.2: Immediate IV contrast anaphylaxis resuscitation guidelines."
    },
    {
      id: "2",
      time: "10:30 AM",
      patientName: "Emily Davis",
      procedure: "Pediatric Chest X-Ray",
      department: "Pediatrics",
      guides: [
        { title: "Article: Infection Control in Pediatric Wards", link: "/dashboard/knowledge" },
        { title: "SOP-PED-09: Pediatric Radiation Protection Guide", link: "/dashboard/policies" }
      ],
      infection: "Hospital Scrub Standard 2.4: Sterile gowning & pediatric hand washing protocol.",
      equipment: ["Child-sized lead apron shield", "Adjustable immobilizer stand"],
      emergency: "Escalation: Pediatric sedation safety protocol (POL-PED-02)."
    },
    {
      id: "3",
      time: "01:00 PM",
      patientName: "Robert Taylor",
      procedure: "Cardiac Sedation Imaging",
      department: "Cardiology",
      guides: [
        { title: "POL-CARD-12: Emergency Cardiac Resuscitation Protocol", link: "/dashboard/policies" },
        { title: "POL-RAD-04: Clinical Sedation & Continuous Monitoring", link: "/dashboard/policies" }
      ],
      infection: "SOP-CARD-02: Cardiovascular Lab Sterility Standards.",
      equipment: ["Continuous ECG monitor leads", "Pulse Oximeter", "Emergency crash cart (checked/calibrated)"],
      emergency: "Code Blue Protocol: Activate AED and crash cart response team instantly."
    },
    {
      id: "4",
      time: "02:30 PM",
      patientName: "Maria Garcia",
      procedure: "Wisdom Tooth Digital Scan",
      department: "Dental",
      guides: [
        { title: "Patient Guide: Post-Extraction Dental Care instructions", link: "/dashboard/patient-education" },
        { title: "SOP-DENT-08: Panoramic Dental Scanner Calibration", link: "/dashboard/policies" }
      ],
      infection: "SOP-SAN-09: Dental chair and sensor sleeve sanitization protocol.",
      equipment: ["Sterilized dental sensor bite-block", "Lead collar shield"],
      emergency: "Sedation overdose protocol: Dental block reversal guidelines."
    }
  ];

  const [selectedApptId, setSelectedApptId] = useState<string>("1");
  const activeAppt = appointments.find(a => a.id === selectedApptId) || appointments[0];

  return (
    <div className="space-y-8">
      {/* 1. Daily Briefing Header */}
      <div className="bg-gradient-to-r from-teal-500/10 via-primary/5 to-transparent border border-primary/20 p-6 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider mb-2">
          <Sparkles className="h-4 w-4 animate-pulse" />
          <span>CareDocs Daily Briefing — July 6, 2026</span>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight">Good morning, {user.name}</h2>
        <p className="text-muted text-sm mt-1 max-w-3xl leading-relaxed">
          Welcome to your morning dashboard. Here is your personalized regulatory updates list, expiring training courses, and context-aware guidelines for tomorrow's patient schedule.
        </p>
      </div>

      {/* 2. Morning Briefing Action Items List */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Box 1: Expiring Certifications */}
        <div className="bg-card border border-border p-5 rounded-2xl relative">
          <h4 className="font-extrabold text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <AlertTriangle className="h-4 w-4 text-red-500" /> Expiring & Overdue Items
          </h4>
          <div className="mt-4 space-y-3">
            {expiredPolicies.length > 0 ? (
              <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
                <div className="font-bold text-xs text-red-700 dark:text-red-400">Policy Overdue Review</div>
                <div className="text-[10px] text-muted-foreground mt-0.5">{expiredPolicies[0].code} expired 30 days ago.</div>
                <Link href="/dashboard/policies" className="text-[10px] text-primary font-bold hover:underline inline-flex items-center gap-1 mt-2">
                  Review & Revise <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            ) : (
              <div className="text-xs text-muted">No overdue policy reviews.</div>
            )}
            
            <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl">
              <div className="font-bold text-xs text-amber-700 dark:text-amber-400">Assigned Refresher Path</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">HIPAA Awareness Refresher is due in 12 days.</div>
              <Link href="/dashboard/learning" className="text-[10px] text-primary font-bold hover:underline inline-flex items-center gap-1 mt-2">
                Open Course Portal <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Box 2: Newly Published Documents */}
        <div className="bg-card border border-border p-5 rounded-2xl">
          <h4 className="font-extrabold text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-primary" /> Active Regulations
          </h4>
          <div className="mt-4 space-y-3">
            <div className="p-3 bg-secondary/30 rounded-xl">
              <div className="font-bold text-xs">Sedation Monitoring Policy</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">POL-RAD-04 was updated to version 2.1.</div>
              <Link href="/dashboard/knowledge" className="text-[10px] text-primary font-bold hover:underline inline-flex items-center gap-1 mt-2">
                Read document <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="p-3 bg-secondary/30 rounded-xl">
              <div className="font-bold text-xs">Imaging Room Sanitization</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">New sanitizer guidelines added in SOP-SAN-14.</div>
            </div>
          </div>
        </div>

        {/* Box 3: AI Learning Recommendations */}
        <div className="bg-card border border-border p-5 rounded-2xl">
          <h4 className="font-extrabold text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Award className="h-4.5 w-4.5 text-primary" /> AI Training Pathway
          </h4>
          <div className="mt-4 space-y-3">
            <div className="p-3 bg-secondary/30 rounded-xl flex items-start gap-2.5">
              <BrainCircuit className="h-4.5 w-4.5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-xs">Pediatric Ward Infection</div>
                <div className="text-[10px] text-muted-foreground mt-0.5">Recommended based on your Pediatrics department enrollment.</div>
                <Link href="/dashboard/learning" className="text-[10px] text-primary font-bold hover:underline inline-flex items-center gap-1 mt-2">
                  Start training <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. AI Context-Aware Scheduling Panel (Fulfills Vision Item 1) */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-secondary/40 p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            <h3 className="font-extrabold text-sm">AI Context-Aware Patient Schedule</h3>
          </div>
          <span className="text-[10px] bg-primary/10 border border-primary/20 text-primary font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" /> Active Contextual Intelligence
          </span>
        </div>

        <div className="grid md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-border">
          {/* Schedule List */}
          <div className="md:col-span-2 p-4 space-y-2 max-h-[360px] overflow-y-auto">
            {appointments.map((appt) => {
              const isActive = appt.id === selectedApptId;
              return (
                <button
                  key={appt.id}
                  onClick={() => setSelectedApptId(appt.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex justify-between items-center group
                    ${isActive 
                      ? "bg-primary/10 border-primary text-primary" 
                      : "bg-card border-border hover:bg-secondary/30 text-foreground"}`}
                >
                  <div>
                    <div className="font-extrabold text-xs group-hover:underline">{appt.patientName}</div>
                    <div className="text-[10px] text-muted-foreground mt-1 font-semibold">{appt.procedure}</div>
                  </div>
                  <div className="text-[9px] font-mono bg-background px-2 py-0.5 rounded border border-border/20 self-center">
                    {appt.time}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Contextual Recommendations Panel */}
          <div className="md:col-span-3 p-6 bg-secondary/5 space-y-4">
            <div className="flex justify-between items-start border-b border-border pb-3">
              <div>
                <h4 className="font-bold text-sm text-foreground">Guidelines for {activeAppt.patientName}</h4>
                <p className="text-[10px] text-muted mt-0.5">Automatically compiled for: **{activeAppt.procedure}**</p>
              </div>
              <span className="text-[9px] font-bold bg-secondary px-2.5 py-1 rounded text-secondary-foreground uppercase tracking-wider">
                {activeAppt.department}
              </span>
            </div>

            {/* Rec 1: Procedure Guides */}
            <div className="space-y-2">
              <span className="text-[9px] font-extrabold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                <ClipboardList className="h-3.5 w-3.5" /> Procedure Guides & Policies
              </span>
              <div className="space-y-1.5">
                {activeAppt.guides.map((g, idx) => (
                  <Link
                    key={idx}
                    href={g.link}
                    className="p-2.5 bg-card border border-border hover:border-primary/40 rounded-xl text-xs font-semibold hover:text-primary transition-all flex items-center justify-between group"
                  >
                    <span>{g.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Rec 2: Infection Protocol & Equipment Checklist */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-2">
                <span className="text-[9px] font-extrabold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" /> Infection Protocol
                </span>
                <div className="p-3 bg-card border border-border rounded-xl text-[10px] text-muted leading-relaxed font-semibold">
                  {activeAppt.infection}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[9px] font-extrabold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <CheckSquare className="h-3.5 w-3.5" /> Required Equipment Checklist
                </span>
                <div className="bg-card border border-border rounded-xl p-3 space-y-1">
                  {activeAppt.equipment.map((eq, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-[10px] text-muted font-semibold">
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      <span>{eq}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Rec 3: Emergency Protocol */}
            <div className="space-y-1 border-t border-border pt-3">
              <span className="text-[9px] font-extrabold uppercase tracking-wider text-red-500 flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 animate-pulse" /> Emergency Safety Protocol
              </span>
              <div className="p-2.5 bg-red-500/5 border border-red-500/10 rounded-xl text-[10px] text-red-700 dark:text-red-400 font-semibold">
                {activeAppt.emergency}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Stat Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card border border-border p-5 rounded-2xl flex flex-col justify-between card-glow">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-muted">Active Policies</span>
              <h3 className="text-3xl font-extrabold mt-1">{policyCount}</h3>
            </div>
            <div className="p-2 bg-primary/10 rounded-xl text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
          </div>
          <div className="text-[10px] text-muted font-medium mt-4 flex items-center gap-1">
            <TrendingUp className="h-3 w-3 text-success" />
            <span className="text-success font-bold">100%</span> compliance target active
          </div>
        </div>

        <div className="bg-card border border-border p-5 rounded-2xl flex flex-col justify-between card-glow">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-muted">Standard SOPs</span>
              <h3 className="text-3xl font-extrabold mt-1">{sopCount}</h3>
            </div>
            <div className="p-2 bg-primary/10 rounded-xl text-primary">
              <FileText className="h-5 w-5" />
            </div>
          </div>
          <div className="text-[10px] text-muted font-medium mt-4 flex items-center gap-1">
            <CheckCircle className="h-3.5 w-3.5 text-success" />
            <span>All rooms calibrated and sanitised</span>
          </div>
        </div>

        <div className="bg-card border border-border p-5 rounded-2xl flex flex-col justify-between card-glow">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-muted">Staff Training Paths</span>
              <h3 className="text-3xl font-extrabold mt-1">{courseCount}</h3>
            </div>
            <div className="p-2 bg-primary/10 rounded-xl text-primary">
              <BookOpen className="h-5 w-5" />
            </div>
          </div>
          <div className="text-[10px] text-muted font-medium mt-4 flex items-center gap-1">
            <Award className="h-3.5 w-3.5 text-primary" />
            <span>Quizzes & certificates active</span>
          </div>
        </div>

        <div className="bg-card border border-border p-5 rounded-2xl flex flex-col justify-between card-glow">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-muted">Knowledge Articles</span>
              <h3 className="text-3xl font-extrabold mt-1">{articleCount}</h3>
            </div>
            <div className="p-2 bg-primary/10 rounded-xl text-primary">
              <BrainCircuit className="h-5 w-5" />
            </div>
          </div>
          <div className="text-[10px] text-muted font-medium mt-4 flex items-center gap-1">
            <span>Fuzzy & semantic search enabled</span>
          </div>
        </div>
      </div>

      {/* 5. Interactive Compliance Charts */}
      <DashboardCharts />

      {/* 6. Curated Marketplace Promo Banner (Marketplace Marketplace preview) */}
      <div className="border border-border bg-card p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[9px] bg-primary/10 border border-primary/20 text-primary font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            Curated Knowledge Marketplace
          </div>
          <h3 className="font-extrabold text-base leading-snug">Need professional presets? Install Curated Knowledge Packs.</h3>
          <p className="text-xs text-muted max-w-xl leading-relaxed">
            Install certified document packs for dental practice, orthodontics, front-desk, HIPAA compliance, or OSHA. Instant templates for policies, SOPs, quizzes, and learning guides.
          </p>
        </div>
        <Link
          href="/dashboard/marketplace"
          className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-xl text-xs font-bold transition-all shadow-sm hover:shadow-md cursor-pointer inline-flex items-center gap-1.5 flex-shrink-0 self-end sm:self-center"
        >
          Open Marketplace <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
