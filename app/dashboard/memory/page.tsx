"use client";

import React, { useState } from "react";
import { 
  Brain, 
  User, 
  Clock, 
  ThumbsUp, 
  Plus, 
  Award, 
  Sparkles,
  Search,
  BookOpen
} from "lucide-react";

type MemoryTip = {
  id: string;
  title: string;
  category: string;
  content: string;
  contributor: string;
  experience: string;
  date: string;
  likes: number;
};

export default function MemoryPage() {
  const [tips, setTips] = useState<MemoryTip[]>([
    {
      id: "1",
      title: "Radiology Contrast Dye IV Prep in Elderly Patients",
      category: "Radiology",
      content: "Avoid superficial wrist veins for high-rate contrast injectors to minimize vascular rupture risk. Always prefer basilic or median cubital veins when possible. Warm contrast syringe to body temperature first to lower viscosity.",
      contributor: "Dr. Robert Chen (Chief Radiologist)",
      experience: "14 years clinical experience",
      date: "May 12, 2026",
      likes: 12
    },
    {
      id: "2",
      title: "Pediatric Patient Scan Anxiety Management Workflow",
      category: "Pediatrics",
      content: "Utilize child-distractor video toys during IV contrast needle placements. Allow parents to hold hands inside the room with lead protection shields until scan commences. Reduces pediatric scan cancellation rates by 40%.",
      contributor: "Nurse Emily Taylor (Pediatric Lead MSN)",
      experience: "9 years clinical experience",
      date: "Jun 02, 2026",
      likes: 8
    },
    {
      id: "3",
      title: "Calibration Check on Dental Scanner Tracks",
      category: "Dental",
      content: "Complete daily calibration checks at 8:00 AM before intake. Ensure scanner sensor tracks are wiped down using microfiber cloth; any microdust can mimic shadows on diagnostic panoramic scans.",
      contributor: "John Doe (Lead Dental Technologist)",
      experience: "7 years clinical experience",
      date: "Jun 20, 2026",
      likes: 5
    }
  ]);

  // Form states
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [contributor, setContributor] = useState("");
  const [experience, setExperience] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !category || !contributor || !content) {
      alert("Please fill in all required fields.");
      return;
    }
    const newTip: MemoryTip = {
      id: String(tips.length + 1),
      title,
      category,
      content,
      contributor,
      experience: experience || "Staff member",
      date: "Jul 06, 2026",
      likes: 0
    };
    setTips([newTip, ...tips]);
    setIsAdding(false);
    setTitle("");
    setCategory("");
    setContributor("");
    setExperience("");
    setContent("");
  };

  const handleLike = (id: string) => {
    setTips(prev => prev.map(tip => tip.id === id ? { ...tip, likes: tip.likes + 1 } : tip));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1 bg-primary/10 border border-primary/20 text-primary font-bold px-2.5 py-1 rounded-full text-[9px] uppercase tracking-wider mb-2">
            <Sparkles className="h-3.5 w-3.5" /> Institutional Knowledge Base
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Institutional Memory</h2>
          <p className="text-muted text-sm mt-1">
            Capture and preserve expert clinical workflows, lessons learned, and best practices. Retain critical care playbooks before staff rotate or retire.
          </p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Share Clinical Tip
        </button>
      </div>

      {/* Share Form */}
      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-card border border-border p-6 rounded-2xl space-y-4 animate-fade-in shadow-sm">
          <h3 className="font-extrabold text-sm text-foreground">Record Playbook Tip</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Clinical Topic / Title</label>
              <input 
                type="text" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder="e.g. Managing Pediatric Patient scanner panic"
                className="w-full bg-secondary/20 border border-border rounded-xl px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Department Specialty</label>
              <input 
                type="text" 
                value={category} 
                onChange={(e) => setCategory(e.target.value)} 
                placeholder="e.g. Radiology / Cardiology / Pediatrics"
                className="w-full bg-secondary/20 border border-border rounded-xl px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Contributor Name & Title</label>
              <input 
                type="text" 
                value={contributor} 
                onChange={(e) => setContributor(e.target.value)} 
                placeholder="e.g. Dr. Robert Chen"
                className="w-full bg-secondary/20 border border-border rounded-xl px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Clinical Experience / Background</label>
              <input 
                type="text" 
                value={experience} 
                onChange={(e) => setExperience(e.target.value)} 
                placeholder="e.g. 14 years clinical experience"
                className="w-full bg-secondary/20 border border-border rounded-xl px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted">Playbook Tip / Lessons Learned</label>
              <textarea 
                value={content} 
                onChange={(e) => setContent(e.target.value)} 
                placeholder="Describe your workflow optimization, tips, or clinical rules of thumb..."
                rows={3}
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
              Preserve Tip
            </button>
          </div>
        </form>
      )}

      {/* Tips catalog */}
      <div className="space-y-6 animate-fade-in">
        {tips.map((tip) => (
          <div 
            key={tip.id} 
            className="bg-card border border-border p-6 rounded-2xl flex flex-col justify-between gap-4 card-glow relative"
          >
            {/* Header info */}
            <div className="flex justify-between items-start flex-wrap gap-2 border-b border-border/40 pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] bg-secondary px-2.5 py-0.5 rounded-full text-secondary-foreground font-bold uppercase">
                    {tip.category}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-semibold flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> Shared {tip.date}
                  </span>
                </div>
                <h3 className="font-extrabold text-sm text-foreground">{tip.title}</h3>
              </div>

              <div className="flex items-center gap-1 text-[10px] bg-primary/10 border border-primary/20 text-primary font-bold px-2 py-0.5 rounded">
                <Award className="h-3.5 w-3.5" /> Verified playbook
              </div>
            </div>

            {/* Playbook Content */}
            <p className="text-xs text-muted-foreground leading-relaxed bg-secondary/15 p-3.5 rounded-xl font-semibold border border-border/20">
              "{tip.content}"
            </p>

            {/* Contributor metadata & upvote button */}
            <div className="flex justify-between items-center text-xs flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-primary/20 flex items-center justify-center text-primary font-extrabold text-[10px]">
                  {tip.contributor.substring(4, 6)}
                </div>
                <div>
                  <div className="font-extrabold text-[11px] text-foreground">{tip.contributor}</div>
                  <div className="text-[9px] text-muted font-bold">{tip.experience}</div>
                </div>
              </div>

              <button
                onClick={() => handleLike(tip.id)}
                className="bg-secondary/40 hover:bg-primary/10 hover:text-primary border border-border px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <ThumbsUp className="h-3.5 w-3.5 text-muted-foreground" />
                <span>Helpful ({tip.likes})</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
