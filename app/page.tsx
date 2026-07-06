"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Search, 
  BookOpen, 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  ArrowRight, 
  Brain, 
  Activity, 
  Sparkles, 
  Database,
  Building,
  GraduationCap,
  Volume2,
  LineChart,
  Menu,
  X
} from "lucide-react";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const sampleQuestions = [
    "How do we prepare a patient for a CT scan?",
    "Where is our sedation policy?",
    "HIPAA rules for text messages",
  ];

  const simulateSearch = (query: string) => {
    setIsSearching(true);
    setSearchResult(null);
    setActiveStep(0);

    setTimeout(() => {
      setActiveStep(1);
      setTimeout(() => {
        setActiveStep(2);
        setTimeout(() => {
          setIsSearching(false);
          if (query.toLowerCase().includes("ct scan")) {
            setSearchResult(
              "Based on SOP-CLIN-01 (Contrast IV Insertion Protocol) & Patient Preparation Guideline:\n1. NPO (Nothing by mouth) for 4 hours before your CT scan.\n2. Verify creatinine levels within 30 days (must be > 60 mL/min/1.73m²).\n3. Establish 20G IV in baseline median cubital vein."
            );
          } else if (query.toLowerCase().includes("sedation")) {
            setSearchResult(
              "According to POL-RAD-04 (Clinical Sedation & Continuous Monitoring):\n1. Continuous pulse oximetry and ECG monitoring mandatory.\n2. Emergency cart (Crash Cart) must be checked and stationed in the imaging suite.\n3. Reversal agent (Flumazenil) must be present in room."
            );
          } else {
            setSearchResult(
              "According to HIPAA Privacy Standard Reference (POL-HIPAA-09):\n1. Patient health information (PHI) must never be sent via SMS or personal accounts.\n2. All communications must go through the CareDocs Secure Messaging Portal.\n3. Multi-factor authentication must be enabled for all staff devices."
            );
          }
        }, 1000);
      }, 800);
    }, 800);
  };

  const handleSampleClick = (q: string) => {
    setSearchQuery(q);
    simulateSearch(q);
  };

  return (
    <div className="min-h-screen bg-background font-sans antialiased text-foreground overflow-x-hidden">
      {/* Navigation */}
      <header className="sticky top-0 z-50 glass border-b border-border/40 px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="h-6 w-6 text-primary animate-pulse" />
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            CareDocs
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-muted">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#demo" className="hover:text-foreground transition-colors">Interactive Demo</a>
          <a href="#architecture" className="hover:text-foreground transition-colors">SaaS Architecture</a>
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <Link 
            href="/login" 
            className="text-sm font-semibold text-muted hover:text-foreground transition-colors"
          >
            Sign In
          </Link>
          <Link 
            href="/login" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-sm hover:shadow-md"
          >
            Launch Platform
          </Link>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-1.5 hover:bg-secondary rounded-lg text-muted hover:text-foreground cursor-pointer"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bg-background/95 backdrop-blur border-b border-border z-40 p-6 space-y-4 animate-fade-in text-sm font-bold flex flex-col">
          <a 
            href="#features" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="py-2 border-b border-border/20 text-muted hover:text-foreground"
          >
            Features
          </a>
          <a 
            href="#demo" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="py-2 border-b border-border/20 text-muted hover:text-foreground"
          >
            Interactive Demo
          </a>
          <a 
            href="#architecture" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="py-2 border-b border-border/20 text-muted hover:text-foreground"
          >
            SaaS Architecture
          </a>
          <Link 
            href="/login" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="py-2 border-b border-border/20 text-muted hover:text-foreground"
          >
            Sign In
          </Link>
          <Link 
            href="/login" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 py-3 rounded-xl text-center font-bold transition-all shadow-sm"
          >
            Launch Platform
          </Link>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-20 sm:pt-24 pb-16 sm:pb-20 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Background Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-primary/10 rounded-full blur-[100px] -z-10" />
        <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-accent/10 rounded-full blur-[80px] -z-10" />

        <div className="inline-flex items-center gap-2 bg-secondary px-3 py-1 rounded-full text-xs font-medium text-secondary-foreground mb-6 shadow-sm">
          <Sparkles className="h-3 w-3 text-primary flex-shrink-0" />
          <span className="truncate">Active Intelligence Platform for Enterprise Healthcare</span>
        </div>
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl leading-tight">
          The right healthcare knowledge.{" "}
          <span className="bg-gradient-to-r from-primary via-teal-500 to-accent bg-clip-text text-transparent">
            Delivered at the right moment.
          </span>
        </h1>
        
        <p className="text-muted text-base sm:text-lg md:text-xl max-w-2xl mt-5 sm:mt-6 leading-relaxed px-2">
          CareDocs centralizes scattered clinical SOPs, outdated policies, training materials, and patient education guides into an active, context-aware Healthcare Knowledge Operating System.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 sm:mt-10 w-full sm:w-auto">
          <Link 
            href="/login" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group text-sm sm:text-base"
          >
            Get Started For Free
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a 
            href="#demo" 
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold transition-all text-sm sm:text-base text-center"
          >
            Try Live Search Demo
          </a>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-20 w-full border border-border/40 p-4 sm:p-6 rounded-2xl bg-card/50 backdrop-blur-sm">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-primary">99.9%</div>
            <p className="text-[10px] sm:text-xs text-muted mt-1 uppercase tracking-wider font-semibold">Search Accuracy</p>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-primary">4.2 hrs</div>
            <p className="text-[10px] sm:text-xs text-muted mt-1 uppercase tracking-wider font-semibold">Saved per Clinician/Wk</p>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-primary">100%</div>
            <p className="text-[10px] sm:text-xs text-muted mt-1 uppercase tracking-wider font-semibold">HIPAA-Ready & Secure</p>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-primary">15 min</div>
            <p className="text-[10px] sm:text-xs text-muted mt-1 uppercase tracking-wider font-semibold">New Staff Onboarding</p>
          </div>
        </div>
      </section>

      {/* Interactive Search Console Demo */}
      <section id="demo" className="py-14 sm:py-20 bg-secondary/30 border-y border-border/30 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Experience the Knowledge Search Engine</h2>
            <p className="text-muted mt-2">Ask a clinical preparation or compliance question to see how MedKnow AI generates cited answers.</p>
          </div>

          <div className="border border-border bg-card rounded-2xl shadow-xl overflow-hidden">
            {/* Window bar */}
            <div className="bg-secondary/50 px-4 py-3 flex items-center gap-2 border-b border-border">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="text-xs text-muted ml-4 font-mono select-none">caredocs-copilot-engine</span>
            </div>

            <div className="p-6 md:p-8">
              {/* Sample helper chips */}
              <div className="flex flex-wrap gap-2 items-center mb-6">
                <span className="text-xs text-muted font-medium">Try asking:</span>
                {sampleQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSampleClick(q)}
                    className="text-xs bg-secondary hover:bg-primary/10 hover:text-primary border border-border px-3 py-1.5 rounded-full transition-all cursor-pointer font-medium"
                  >
                    "{q}"
                  </button>
                ))}
              </div>

              {/* Input Box */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted h-5 w-5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Ask anything, e.g. How do we prepare a patient for a CT scan?"
                    className="w-full bg-secondary/30 border border-border rounded-xl pl-12 pr-4 py-4 text-base focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    onKeyDown={(e) => e.key === "Enter" && searchQuery && simulateSearch(searchQuery)}
                  />
                </div>
                <button
                  onClick={() => searchQuery && simulateSearch(searchQuery)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-4 rounded-xl font-semibold transition-all flex items-center gap-2"
                >
                  Search
                </button>
              </div>

              {/* Status and output */}
              <div className="mt-8 min-h-[160px] border border-border bg-secondary/10 rounded-xl p-6 font-mono text-sm relative">
                {isSearching && (
                  <div className="flex flex-col gap-2 text-muted">
                    <div className="flex items-center gap-2 text-primary font-semibold">
                      <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                      <span>AI Engine Processing Query...</span>
                    </div>
                    <div className={`transition-opacity duration-300 ${activeStep >= 1 ? "opacity-100" : "opacity-40"}`}>
                      ✓ Scanning clinical databases, SOPs, and policies...
                    </div>
                    <div className={`transition-opacity duration-300 ${activeStep >= 2 ? "opacity-100" : "opacity-40"}`}>
                      ✓ Synthesizing answers and verifying compliance citations...
                    </div>
                  </div>
                )}

                {!isSearching && !searchResult && (
                  <div className="flex flex-col items-center justify-center text-center text-muted h-32">
                    <Brain className="h-8 w-8 mb-2 opacity-50" />
                    <p className="font-sans text-sm">Enter a search question above or select a sample question to trigger the AI response.</p>
                  </div>
                )}

                {!isSearching && searchResult && (
                  <div className="prose text-foreground max-w-none prose-sm font-sans animate-fade-in">
                    <div className="mb-4 text-xs font-mono bg-success/15 border border-success/30 text-success px-3 py-1 rounded inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Verified Source: Clinically Approved Policies & SOPs
                    </div>
                    <div dangerouslySetInnerHTML={{ __html: searchResult.replace(/\n/g, '<br/>') }} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section id="features" className="py-14 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Core Modules & Capabilities</h2>
          <p className="text-muted mt-3 max-w-2xl mx-auto">CareDocs converts your static, inactive document directories into an active knowledge intelligence platform.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="border border-border/50 rounded-2xl p-6 bg-card card-glow">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-5">
              <Search className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-lg">AI Semantic Search</h3>
            <p className="text-muted text-sm mt-2 leading-relaxed">
              Instantly search through policies, training programs, and clinical guides using natural language. No more keyword filtering.
            </p>
          </div>
          {/* Card 2 */}
          <div className="border border-border/50 rounded-2xl p-6 bg-card card-glow">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-5">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-lg">Staff Learning & Quizzes</h3>
            <p className="text-muted text-sm mt-2 leading-relaxed">
              Create employee training pathways (HIPAA, Infection Control, CPR). Auto-generate assessment quizzes and track compliance metrics.
            </p>
          </div>
          {/* Card 3 */}
          <div className="border border-border/50 rounded-2xl p-6 bg-card card-glow">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-5">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-lg">Active Policy Lifecycle</h3>
            <p className="text-muted text-sm mt-2 leading-relaxed">
              Create, review, and approve clinical regulations. The system tracks review dates and automatically highlights expired guidelines.
            </p>
          </div>
          {/* Card 4 */}
          <div className="border border-border/50 rounded-2xl p-6 bg-card card-glow">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-5">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-lg">SOP Builder & Versioning</h3>
            <p className="text-muted text-sm mt-2 leading-relaxed">
              Standardize operational procedures with rich attachments and version control, maintaining consistency across multiple locations.
            </p>
          </div>
          {/* Card 5 */}
          <div className="border border-border/50 rounded-2xl p-6 bg-card card-glow">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-5">
              <Volume2 className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-lg">Patient Education Generator</h3>
            <p className="text-muted text-sm mt-2 leading-relaxed">
              Instantly generate simplified, patient-friendly guidance and brochures from raw clinical protocols with direct doctor review.
            </p>
          </div>
          {/* Card 6 */}
          <div className="border border-border/50 rounded-2xl p-6 bg-card card-glow">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-5">
              <LineChart className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-lg">Knowledge Analytics</h3>
            <p className="text-muted text-sm mt-2 leading-relaxed">
              Monitor course completions, identify critical knowledge gaps based on search trends, and audit active staff compliance.
            </p>
          </div>
        </div>
      </section>

      {/* Target Audiences / Multitenancy */}
      <section className="py-14 sm:py-20 bg-secondary/10 border-t border-border/40 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 sm:gap-12">
          <div className="flex-1">
            <h2 className="text-3xl font-bold tracking-tight">Built for Multi-Tenant Healthcare Organizations</h2>
            <p className="text-muted mt-4 leading-relaxed">
              Whether you are a hospital system, dental franchise network, or a private clinic, CareDocs offers securely isolated workspaces for departments and clinic branches.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-medium text-sm">Hospitals</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-medium text-sm">Dental Groups</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-medium text-sm">Clinics</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-medium text-sm">Laboratories</span>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full relative">
            {/* Visual Architecture Representation */}
            <div className="border border-border bg-card p-6 rounded-2xl shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-2xl" />
              <h4 className="font-bold text-sm text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                <Database className="h-4 w-4" /> Isolated Tenant Workspaces
              </h4>
              <div className="space-y-3">
                <div className="bg-secondary/40 border border-border p-3.5 rounded-xl flex items-center gap-3">
                  <Building className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-bold text-xs">Tenant 1: CareDocs Dental Network</div>
                    <div className="text-[10px] text-muted font-mono mt-0.5">DB schema: caredocs_dental_prod (isolated)</div>
                  </div>
                </div>
                <div className="bg-secondary/40 border border-border p-3.5 rounded-xl flex items-center gap-3">
                  <Building className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-bold text-xs">Tenant 2: Saint Jude Radiology</div>
                    <div className="text-[10px] text-muted font-mono mt-0.5">DB schema: stjude_rad_prod (isolated)</div>
                  </div>
                </div>
                <div className="bg-secondary/40 border border-border p-3.5 rounded-xl flex items-center gap-3">
                  <Building className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-bold text-xs">Tenant 3: Apex Cardiology Partners</div>
                    <div className="text-[10px] text-muted font-mono mt-0.5">DB schema: apex_cardio_prod (isolated)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="border-t border-border bg-card px-4 sm:px-6 py-10 sm:py-12 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Ready to centralize your clinical knowledge?</h2>
          <p className="text-muted mt-3 text-sm sm:text-base px-2">Empower your staff, simplify patient guides, and ensure HIPAA compliance with CareDocs.</p>
          <div className="mt-6 sm:mt-8">
            <Link 
              href="/login" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold transition-all shadow-md inline-flex items-center gap-2 text-sm sm:text-base"
            >
              Access Demo Platform
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </Link>
          </div>
          <div className="mt-10 sm:mt-16 text-xs text-muted border-t border-border/50 pt-6 sm:pt-8 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
            <div>© {new Date().getFullYear()} CareDocs. All rights reserved.</div>
            <div className="flex items-center gap-1.5 text-muted">
              Healthcare system by{" "}
              <a 
                href="https://www.medclinicx.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 font-bold underline underline-offset-2 transition-colors"
              >
                Med Clinic X
              </a>
            </div>
            <div className="flex gap-4">
              <a href="#" className="hover:underline">Privacy Policy</a>
              <a href="#" className="hover:underline">Terms of Service</a>
              <a href="#" className="hover:underline">HIPAA Statement</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
