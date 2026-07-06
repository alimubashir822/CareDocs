"use client";

import React, { useState } from "react";
import { 
  Settings, 
  CheckCircle, 
  HelpCircle, 
  Loader2, 
  Sparkles,
  Link2,
  AlertCircle
} from "lucide-react";

type Integration = {
  id: string;
  name: string;
  category: "EHR" | "PRODUCTIVITY" | "COMMUNICATION" | "STORAGE";
  description: string;
  connected: boolean;
  docUrl?: string;
};

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: "epic",
      name: "Epic EHR",
      category: "EHR",
      description: "Sync patient records, schedule details, and clinical directives directly to CareDocs context-aware recommending engine.",
      connected: false
    },
    {
      id: "cerner",
      name: "Oracle Cerner",
      category: "EHR",
      description: "Import clinician rosters, clinical care pathways, and policy checkoff updates from Cerner databases.",
      connected: false
    },
    {
      id: "opendental",
      name: "Open Dental",
      category: "EHR",
      description: "Map dental procedure codes and panoramic scanner calibration standards directly into patient preparation feeds.",
      connected: false
    },
    {
      id: "sharepoint",
      name: "Microsoft SharePoint",
      category: "PRODUCTIVITY",
      description: "Index corporate SharePoint folders. CareDocs AI will ingest, tag, and structure PDF, Word, and PowerPoint manuals.",
      connected: true
    },
    {
      id: "gworkspace",
      name: "Google Workspace",
      category: "PRODUCTIVITY",
      description: "Index Google Drive folders to ingest clinical handbooks, HIPAA documentation templates, and department SOP sheets.",
      connected: false
    },
    {
      id: "slack",
      name: "Slack",
      category: "COMMUNICATION",
      description: "Receive real-time push alerts on Slack channels for expired policies, compliance review actions, and incident logs.",
      connected: true
    },
    {
      id: "teams",
      name: "Microsoft Teams",
      category: "COMMUNICATION",
      description: "Embed the CareDocs AI Clinical Copilot search widget directly inside Microsoft Teams chat tabs.",
      connected: false
    },
    {
      id: "s3",
      name: "AWS S3 Storage",
      category: "STORAGE",
      description: "Store validated clinical guides, course training video MP4 files, and generated patient education PDFs in S3 buckets.",
      connected: true
    }
  ]);

  const [connectingId, setConnectingId] = useState<string | null>(null);

  const toggleConnection = (id: string, name: string) => {
    const isConnecting = !integrations.find(i => i.id === id)?.connected;
    
    if (isConnecting) {
      setConnectingId(id);
      setTimeout(() => {
        setIntegrations(prev => prev.map(item => item.id === id ? { ...item, connected: true } : item));
        setConnectingId(null);
      }, 1500);
    } else {
      setIntegrations(prev => prev.map(item => item.id === id ? { ...item, connected: false } : item));
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border/40 pb-6">
        <div>
          <div className="inline-flex items-center gap-1 bg-primary/10 border border-primary/20 text-primary font-bold px-2.5 py-1 rounded-full text-[9px] uppercase tracking-wider mb-2">
            <Sparkles className="h-3.5 w-3.5" /> CareDocs HKOS Core Connectors
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Integration Marketplace</h2>
          <p className="text-muted text-sm mt-1">
            Connect CareDocs to your EHR platforms, productivity workspaces, team chats, and secure cloud file storages.
          </p>
        </div>
      </div>

      {/* Categories sections */}
      {(["EHR", "PRODUCTIVITY", "COMMUNICATION", "STORAGE"] as const).map((cat) => {
        const catItems = integrations.filter(i => i.category === cat);
        const catLabels: Record<string, string> = {
          EHR: "Clinical EHR / EMR Platforms",
          PRODUCTIVITY: "Productivity & File Intakes",
          COMMUNICATION: "Team Collaboration Systems",
          STORAGE: "Cloud Storage Systems"
        };

        return (
          <div key={cat} className="space-y-4">
            <h3 className="font-extrabold text-sm text-foreground flex items-center gap-1.5 border-l-2 border-primary pl-2 uppercase tracking-wide">
              {catLabels[cat]}
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {catItems.map((item) => {
                const isConnecting = connectingId === item.id;
                return (
                  <div 
                    key={item.id} 
                    className={`bg-card border p-5 rounded-2xl flex flex-col justify-between gap-4 card-glow relative
                      ${item.connected ? "border-success/20 bg-success/[0.01]" : "border-border"}`}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <h4 className="font-extrabold text-sm text-foreground">{item.name}</h4>
                        {item.connected && (
                          <span className="text-[9px] bg-success/15 border border-success/30 text-success font-bold px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-0.5">
                            Active Sync
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-relaxed font-semibold">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <span className="text-[9px] text-muted font-bold flex items-center gap-1">
                        <Link2 className="h-3.5 w-3.5" /> SECURE SSL ENCRYPTED
                      </span>

                      <button
                        onClick={() => toggleConnection(item.id, item.name)}
                        disabled={isConnecting}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50
                          ${item.connected 
                            ? "bg-red-500/10 hover:bg-red-500 hover:text-white border border-red-500/20 text-red-500" 
                            : "bg-primary hover:bg-primary/90 text-primary-foreground"}`}
                      >
                        {isConnecting ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Connecting...
                          </>
                        ) : item.connected ? (
                          "Disconnect"
                        ) : (
                          "Connect System"
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
