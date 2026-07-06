"use client";

import React, { useState, useTransition } from "react";
import { installMarketplacePackAction } from "../../../lib/document-actions";
import { SessionUser } from "../../../lib/auth-actions";
import { 
  Building, 
  ShieldCheck, 
  FileText, 
  Award, 
  ArrowLeft,
  Sparkles,
  Download,
  CheckCircle,
  Loader2
} from "lucide-react";
import Link from "next/link";

type MarketplaceClientProps = {
  user: SessionUser;
};

type Pack = {
  id: string;
  title: string;
  category: string;
  description: string;
  items: string[];
  icon: any;
  color: string;
};

export default function MarketplaceClient({ user }: MarketplaceClientProps) {
  const [installedPacks, setInstalledPacks] = useState<string[]>([]);
  const [installingId, setInstallingId] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const packs: Pack[] = [
    {
      id: "dental",
      title: "Dental Clinic Presets Pack",
      category: "Specialty Practice",
      description: "Complete pre-configured operational package for dental clinics. Provides autoclave sterilization checklists and panoramic radiation shielding protocols.",
      items: ["POL-DENT-01: Radiation Exposure Limits", "SOP-DENT-05: Dental Sensor Autoclave Procedure", "Dental Room Equipment Checklist"],
      icon: Building,
      color: "border-teal-500/20 bg-teal-500/5 text-teal-600 dark:text-teal-400"
    },
    {
      id: "osha",
      title: "OSHA Safety Compliance Pack",
      category: "Regulatory Standards",
      description: "Active exposure control templates and safety guidelines. Helps clinic administrators pass biological safety audits and maintain sharps checklists.",
      items: ["POL-OSHA-03: Bloodborne Pathogens Policy", "OSHA Safety Training Material", "Clinic Exposure Incident Log Form"],
      icon: ShieldCheck,
      color: "border-purple-500/20 bg-purple-500/5 text-purple-600 dark:text-purple-400"
    },
    {
      id: "hipaa",
      title: "HIPAA Communication Security Pack",
      category: "Patient Privacy",
      description: "Protocols for transmitting Protected Health Information (PHI) over messaging, securing mobile devices, and managing patient portals.",
      items: ["POL-HIPAA-09: Secure Electronic Communication Standards", "HIPAA Text & Mobile Security Checklist", "Secure Portal Handout Template"],
      icon: Award,
      color: "border-blue-500/20 bg-blue-500/5 text-blue-600 dark:text-blue-400"
    }
  ];

  const handleInstallPack = (packId: string, packTitle: string) => {
    setInstallingId(packId);
    setSuccessMsg(null);
    
    startTransition(async () => {
      const res = await installMarketplacePackAction(packId);
      setInstallingId(null);
      if (res && res.success) {
        setInstalledPacks(prev => [...prev, packId]);
        setSuccessMsg(`"${packTitle}" installed successfully! Preset documents have been mapped into your active Workspace.`);
      } else {
        alert("Failed to install pack: " + (res?.error || "Unknown error"));
      }
    });
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto font-sans">
      {/* Back to dashboard */}
      <Link 
        href="/dashboard" 
        className="text-xs text-muted hover:text-foreground font-semibold flex items-center gap-1 transition-all"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Dashboard
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border/40 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[9px] bg-primary/10 border border-primary/20 text-primary font-bold px-2.5 py-1 rounded-full uppercase tracking-wider mb-2">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" /> Healthcare Presets Store
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">CareDocs Knowledge Marketplace</h2>
          <p className="text-muted text-sm mt-1">
            Install curated knowledge, compliance guides, SOPs, and quizzes immediately into {user.orgName}.
          </p>
        </div>
      </div>

      {/* Success Alert */}
      {successMsg && (
        <div className="p-4 bg-success/10 border border-success/20 text-success text-xs rounded-xl flex items-center gap-2 font-bold animate-fade-in">
          <CheckCircle className="h-5 w-5" />
          {successMsg}
        </div>
      )}

      {/* Packs Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {packs.map((pack) => {
          const isInstalled = installedPacks.includes(pack.id);
          const isInstalling = installingId === pack.id;
          const Icon = pack.icon;

          return (
            <div 
              key={pack.id} 
              className="bg-card border border-border p-5 rounded-2xl flex flex-col justify-between relative card-glow"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-[9px] bg-secondary px-2.5 py-1 rounded-full text-secondary-foreground font-semibold">
                    {pack.category}
                  </span>
                  <div className={`p-2 rounded-xl border ${pack.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-extrabold text-sm text-foreground leading-snug">{pack.title}</h3>
                  <p className="text-[11px] text-muted leading-relaxed font-semibold">
                    {pack.description}
                  </p>
                </div>

                {/* Included contents */}
                <div className="space-y-2 pt-2">
                  <span className="text-[9px] font-extrabold text-muted uppercase tracking-wider block">Included Templates:</span>
                  <div className="space-y-1.5">
                    {pack.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-secondary/35 p-2 rounded-xl text-[10px] text-muted-foreground font-semibold border border-border/20">
                        <FileText className="h-3.5 w-3.5 flex-shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Install trigger button */}
              <div className="pt-6">
                {isInstalled ? (
                  <button 
                    disabled 
                    className="w-full bg-success/10 border border-success/20 text-success py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle className="h-4 w-4" /> Installed
                  </button>
                ) : (
                  <button
                    disabled={isInstalling}
                    onClick={() => handleInstallPack(pack.id, pack.title)}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm hover:shadow-md disabled:opacity-50"
                  >
                    {isInstalling ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Installing Preset Templates...
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" /> Install Pack
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
