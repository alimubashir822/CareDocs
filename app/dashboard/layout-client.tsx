"use client";

import React, { useState, useTransition, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutUserAction } from "../../lib/auth-actions";
import { askCopilotAction, ChatMessage } from "../../lib/ai-actions";
import { SessionUser } from "../../lib/auth-actions";
import { 
  Activity, 
  Search, 
  BookOpen, 
  ShieldCheck, 
  FileText, 
  Volume2, 
  Building, 
  LogOut, 
  Brain, 
  MessageSquare, 
  Send, 
  X, 
  Sparkles, 
  Menu, 
  ChevronRight, 
  User, 
  Loader2,
  Flame,
  AlertTriangle,
  TrendingUp,
  Settings
} from "lucide-react";

type LayoutClientProps = {
  children: React.ReactNode;
  user: SessionUser;
};

export default function LayoutClient({ children, user }: LayoutClientProps) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState("knowledge");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: `Hello, ${user.name}! I am your **Clinical Copilot**, trained on the approved SOPs, training manuals, and policies of **${user.orgName}**. Ask me any question, or select a quick topic below.` }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isCopilotThinking, setIsCopilotThinking] = useState(false);
  const [isLogoutPending, startLogout] = useTransition();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, []);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;
    const newMessages: ChatMessage[] = [
      ...chatMessages,
      { role: "user", content: text }
    ];
    setChatMessages(newMessages);
    setChatInput("");
    setIsCopilotThinking(true);

    try {
      const agentContextQuery = `[Agent: ${selectedAgent}] ${text}`;
      const res = await askCopilotAction(newMessages.map((m, i) => i === newMessages.length - 1 ? { ...m, content: agentContextQuery } : m));
      
      if (res && res.response) {
        const agentBadges: Record<string, string> = {
          knowledge: "📚 **[Knowledge Agent]**",
          policy: "📄 **[Policy Agent]**",
          learning: "🎓 **[Learning Agent]**",
          patient: "🏥 **[Patient Education Agent]**",
          search: "🔍 **[Search Agent]**",
          analytics: "📊 **[Analytics Agent]**",
          compliance: "⚖️ **[Compliance Agent]**",
        };
        const prefix = agentBadges[selectedAgent] || "📚 **[Knowledge Agent]**";
        setChatMessages(prev => [
          ...prev, 
          { 
            role: "assistant", 
            content: `${prefix} ${res.response.content}` 
          }
        ]);
      } else if (res && res.error) {
        setChatMessages(prev => [...prev, { role: "assistant", content: `Error: ${res.error}` }]);
      }
    } catch (e) {
      setChatMessages(prev => [...prev, { role: "assistant", content: "AI engine failed to respond. Please try again." }]);
    } finally {
      setIsCopilotThinking(false);
    }
  };

  const coreLinks = [
    { name: "Overview Dashboard", href: "/dashboard", icon: Building },
    { name: "AI Knowledge Search", href: "/dashboard/knowledge", icon: Search },
    { name: "Staff Learning Portal", href: "/dashboard/learning", icon: BookOpen },
    { name: "Policies & SOPs", href: "/dashboard/policies", icon: ShieldCheck },
    { name: "Patient Education", href: "/dashboard/patient-education", icon: Volume2 },
  ];

  const opsLinks = [
    { name: "Incident Learning", href: "/dashboard/incidents", icon: AlertTriangle },
    { name: "Quality Improvement", href: "/dashboard/quality-improvement", icon: TrendingUp },
    { name: "Institutional Memory", href: "/dashboard/memory", icon: Brain },
  ];

  const systemLinks = [
    { name: "Knowledge Marketplace", href: "/dashboard/marketplace", icon: Sparkles },
    { name: "Integration Marketplace", href: "/dashboard/integrations", icon: Settings },
  ];

  const quickPrompts = [
    "How do we prep a patient for a CT scan?",
    "Where is our sedation policy?",
    "HIPAA rules for text messages",
  ];

  return (
    <div className="flex min-h-screen bg-background text-foreground overflow-hidden font-sans relative">
      {/* Sidebar Backdrop Overlay on Mobile */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/45 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* 1. Left Sidebar Navigation */}
      <aside 
        className={`bg-sidebar-background border-r border-sidebar-border text-sidebar-foreground flex flex-col transition-all duration-300 select-none fixed lg:static inset-y-0 left-0 z-45 lg:z-30
          ${isSidebarOpen ? "w-64 translate-x-0" : "-translate-x-full lg:translate-x-0 lg:w-16"}`}
      >
        {/* Brand Header */}
        <div className="p-4 flex items-center justify-between border-b border-sidebar-border/40">
          <Link href="/dashboard" className="flex items-center gap-2 overflow-hidden">
            <Activity className="h-6 w-6 text-primary flex-shrink-0 animate-pulse" />
            {isSidebarOpen && (
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent truncate">
                CareDocs
              </span>
            )}
          </Link>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1 hover:bg-secondary/15 rounded-lg text-muted hover:text-foreground cursor-pointer"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Link List */}
        <nav className="flex-1 px-3 py-4 space-y-4 overflow-y-auto max-h-[calc(100vh-140px)] select-none">
          {/* Core Section */}
          <div className="space-y-1">
            {isSidebarOpen && <span className="px-3 text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">Core Platform</span>}
            {coreLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all relative group
                    ${isActive 
                      ? "bg-primary text-primary-foreground shadow-sm" 
                      : "hover:bg-secondary/10 text-slate-300 hover:text-white"
                    }`}
                >
                  <Icon className={`h-4.5 w-4.5 flex-shrink-0 ${isActive ? "text-primary-foreground" : "text-slate-400 group-hover:text-white"}`} />
                  {isSidebarOpen && <span className="truncate">{link.name}</span>}
                </Link>
              );
            })}
          </div>

          {/* Governance Section */}
          <div className="space-y-1">
            {isSidebarOpen && <span className="px-3 text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">Operations & Governance</span>}
            {opsLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all relative group
                    ${isActive 
                      ? "bg-primary text-primary-foreground shadow-sm" 
                      : "hover:bg-secondary/10 text-slate-300 hover:text-white"
                    }`}
                >
                  <Icon className={`h-4.5 w-4.5 flex-shrink-0 ${isActive ? "text-primary-foreground" : "text-slate-400 group-hover:text-white"}`} />
                  {isSidebarOpen && <span className="truncate">{link.name}</span>}
                </Link>
              );
            })}
          </div>

          {/* System Section */}
          <div className="space-y-1">
            {isSidebarOpen && <span className="px-3 text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">System Portals</span>}
            {systemLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all relative group
                    ${isActive 
                      ? "bg-primary text-primary-foreground shadow-sm" 
                      : "hover:bg-secondary/10 text-slate-300 hover:text-white"
                    }`}
                >
                  <Icon className={`h-4.5 w-4.5 flex-shrink-0 ${isActive ? "text-primary-foreground" : "text-slate-400 group-hover:text-white"}`} />
                  {isSidebarOpen && <span className="truncate">{link.name}</span>}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User profile dropdown & organization logo */}
        <div className="p-3 border-t border-sidebar-border/40 bg-black/10">
          <div className="flex items-center gap-3 px-2 py-3 overflow-hidden">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0 uppercase border border-primary/20">
              {user.name.substring(0, 2)}
            </div>
            {isSidebarOpen && (
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-white truncate">{user.name}</div>
                <div className="text-[10px] text-primary font-semibold tracking-wide uppercase flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                  {user.role}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => startLogout(() => logoutUserAction())}
            disabled={isLogoutPending}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold text-red-400 hover:bg-red-500/10 transition-all cursor-pointer disabled:opacity-50"
          >
            {isLogoutPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <LogOut className="h-4 w-4 flex-shrink-0" />
            )}
            {isSidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* 2. Main Content Container */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Header Bar */}
        <header className="h-16 border-b border-border bg-card/40 backdrop-blur px-4 sm:px-6 flex items-center justify-between select-none">
          {/* Org & Dept Info */}
          <div className="flex items-center gap-2 text-sm text-muted">
            {/* Mobile Sidebar Hamburger Trigger */}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-1.5 hover:bg-secondary rounded-lg text-muted hover:text-foreground cursor-pointer mr-1"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
            <span className="font-bold text-foreground truncate max-w-[100px] sm:max-w-none">{user.orgName}</span>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
            <span className="font-semibold text-[10px] sm:text-xs bg-secondary px-2.5 py-1 rounded-full text-secondary-foreground truncate max-w-[100px] sm:max-w-none">
              {user.departmentName || "General Staff"}
            </span>
          </div>

          {/* Trigger widgets */}
          <div className="flex items-center gap-3">
            {/* Emergency Mode Red Trigger */}
            <button
              onClick={() => setIsEmergencyOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600/10 border border-red-600/20 hover:bg-red-600 text-red-500 hover:text-white text-xs font-bold rounded-full transition-all cursor-pointer animate-pulse"
            >
              <Flame className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Emergency Mode</span>
            </button>

            {/* AI Copilot shortcut badge */}
            <button
              onClick={() => setIsCopilotOpen(!isCopilotOpen)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 border border-primary/20 hover:bg-primary/20 text-primary hover:text-primary-foreground text-xs font-bold rounded-full transition-all cursor-pointer"
            >
              <Brain className="h-3.5 w-3.5" />
              <span>AI Copilot</span>
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            </button>

            {/* Command Palette Trigger */}
            <button
              onClick={() => setIsCommandPaletteOpen(true)}
              className="px-3 py-2 bg-secondary/40 border border-border hover:border-primary/45 rounded-xl text-muted hover:text-foreground transition-all flex items-center gap-3 text-xs font-semibold cursor-pointer"
            >
              <Search className="h-4 w-4 text-muted-foreground" />
              <span className="hidden md:inline">Global Search</span>
              <kbd className="hidden sm:inline-flex items-center gap-0.5 bg-secondary px-1.5 py-0.5 rounded text-[10px] border border-border/60 text-muted font-mono select-none">
                Ctrl+K
              </kbd>
            </button>
          </div>
        </header>

        {/* Dashboard Main Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 relative">
          {children}
        </main>
      </div>

      {/* 3. Slide-out AI Copilot Drawer (Floating Right Panel) */}
      <div 
        className={`fixed top-0 right-0 bottom-0 w-full sm:w-80 md:w-96 bg-card border-l border-border shadow-2xl flex flex-col z-40 transition-transform duration-300
          ${isCopilotOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-border bg-secondary/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
              <Brain className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm leading-none flex items-center gap-1.5">
                Clinical Copilot
                <Sparkles className="h-3.5 w-3.5 text-primary animate-pulse" />
              </h3>
              <p className="text-[10px] text-muted font-medium mt-1">AI trained on your approved database</p>
            </div>
          </div>
          <button 
            onClick={() => setIsCopilotOpen(false)}
            className="p-1 hover:bg-secondary rounded-lg text-muted hover:text-foreground cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Multi-Agent Selector Dropdown */}
        <div className="p-3 border-b border-border bg-secondary/10 flex items-center justify-between text-xs select-none">
          <span className="font-bold text-muted-foreground">Select AI Agent:</span>
          <select
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
            className="bg-card border border-border text-foreground px-2.5 py-1 rounded-lg text-[11px] font-bold focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer font-sans"
          >
            <option value="knowledge">📚 Knowledge Agent</option>
            <option value="policy">📄 Policy Agent</option>
            <option value="learning">🎓 Learning Agent</option>
            <option value="patient">🏥 Patient Education Agent</option>
            <option value="search">🔍 Search Agent</option>
            <option value="analytics">📊 Analytics Agent</option>
            <option value="compliance">⚖️ Compliance Agent</option>
          </select>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.map((msg, index) => {
            const isAI = msg.role === "assistant";
            return (
              <div 
                key={index} 
                className={`flex gap-3 max-w-[85%] ${isAI ? "self-start" : "ml-auto flex-row-reverse"}`}
              >
                <div 
                  className={`h-7 w-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold uppercase
                    ${isAI ? "bg-primary/15 text-primary" : "bg-secondary text-secondary-foreground"}`}
                >
                  {isAI ? <Brain className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </div>
                <div 
                  className={`p-3 rounded-2xl text-xs leading-relaxed border
                    ${isAI 
                      ? "bg-secondary/20 border-border text-foreground rounded-tl-none" 
                      : "bg-primary text-primary-foreground border-primary rounded-tr-none shadow-sm"}`}
                >
                  {/* Basic markdown renderer simulation */}
                  <div 
                    className="prose prose-xs max-w-none text-inherit font-sans"
                    dangerouslySetInnerHTML={{ 
                      __html: msg.content
                        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                        .replace(/\*(.*?)\*/g, '<em>$1</em>')
                        .replace(/\n/g, '<br/>')
                    }}
                  />
                </div>
              </div>
            );
          })}

          {isCopilotThinking && (
            <div className="flex gap-3 max-w-[85%] self-start animate-pulse">
              <div className="h-7 w-7 rounded-lg bg-primary/15 flex items-center justify-center text-primary">
                <Brain className="h-4 w-4 animate-spin" />
              </div>
              <div className="p-3 bg-secondary/20 border border-border text-muted rounded-2xl rounded-tl-none text-xs flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                <span>Thinking...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick prompt suggestions */}
        {chatMessages.length === 1 && (
          <div className="px-4 py-3 border-t border-border bg-secondary/10">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mb-2">Suggested Queries</span>
            <div className="space-y-1.5">
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p)}
                  className="w-full text-left text-xs bg-card hover:bg-primary/5 hover:text-primary border border-border p-2 rounded-xl transition-all cursor-pointer font-medium flex items-center justify-between group"
                >
                  <span className="truncate">"{p}"</span>
                  <ChevronRight className="h-3 w-3 text-muted group-hover:text-primary" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input box */}
        <div className="p-4 border-t border-border bg-card flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ask Copilot a question..."
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage(chatInput)}
            className="flex-1 bg-secondary/30 border border-border rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
          />
          <button
            onClick={() => handleSendMessage(chatInput)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 p-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center shadow-sm"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Backdrop overlay for Copilot drawer on mobile */}
      {isCopilotOpen && (
        <div 
          onClick={() => setIsCopilotOpen(false)}
          className="fixed inset-0 bg-black/20 backdrop-blur-xs z-35 md:hidden"
        />
      )}

      {/* 4. Fullscreen AI Emergency Mode Overlay */}
      {isEmergencyOpen && (
        <div className="fixed inset-0 bg-[#0c0a09] text-stone-100 z-50 flex flex-col p-6 overflow-y-auto">
          {/* Emergency Header */}
          <div className="flex items-center justify-between border-b border-red-900/60 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-red-600 flex items-center justify-center text-white animate-ping absolute" />
              <div className="h-10 w-10 rounded-full bg-red-600 flex items-center justify-center text-white relative">
                <Flame className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-red-500 flex items-center gap-2">
                  🚨 EMERGENCY MODE ACTIVE
                </h2>
                <p className="text-xs text-stone-400 font-medium">Radiology Critical Safety & Code Blue Protocols Loaded</p>
              </div>
            </div>
            <button
              onClick={() => setIsEmergencyOpen(false)}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition-all shadow-md cursor-pointer"
            >
              Deactivate Emergency Mode
            </button>
          </div>

          {/* Content grid */}
          <div className="grid md:grid-cols-3 gap-6 flex-grow">
            {/* Col 1: Emergency SOP Reference */}
            <div className="bg-stone-900/80 border border-red-900/40 p-5 rounded-2xl space-y-4">
              <h3 className="font-extrabold text-sm text-red-500 uppercase tracking-wider border-b border-red-900/30 pb-2">
                Critical SOP Guides
              </h3>
              
              <div className="space-y-3">
                <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-850">
                  <div className="font-bold text-xs text-white">1. Cardiac Resuscitation Protocol</div>
                  <p className="text-[10px] text-stone-400 mt-1 leading-relaxed">
                    Start chest compressions immediately (100-120 bpm, 2 inches deep). Don AED and follow instructions. 
                    Epinephrine 1mg IV every 3-5 mins. Call Code Blue.
                  </p>
                </div>
                <div className="p-3.5 bg-stone-950 rounded-xl border border-stone-850">
                  <div className="font-bold text-xs text-white">2. Sedation Overdose/Anaphylaxis</div>
                  <p className="text-[10px] text-stone-400 mt-1 leading-relaxed">
                    Naloxone 0.4mg IV for opioids. Flumazenil 0.2mg IV for benzos. 
                    Administer oxygen via bag-valve mask. Maintain airway.
                  </p>
                </div>
              </div>
            </div>

            {/* Col 2: Crash Cart Checklist */}
            <div className="bg-stone-900/80 border border-red-900/40 p-5 rounded-2xl space-y-4">
              <h3 className="font-extrabold text-sm text-red-500 uppercase tracking-wider border-b border-red-900/30 pb-2">
                Crash Cart Verification Checklist
              </h3>
              <div className="space-y-3">
                {[
                  "Defibrillator Powered & Self-Test Complete",
                  "Oxygen Tank Pressure > 1000 psi & Airway Kit Present",
                  "IV Access Starter Kits & Saline Flushes Present",
                  "Code Blue Meds Bag Intact (Epi, Amiodarone, Atropine)",
                  "Suction Pump Checked & Suction Tubing Connected"
                ].map((check, idx) => (
                  <label key={idx} className="flex items-center gap-3 p-2.5 bg-stone-950 rounded-xl border border-stone-850 cursor-pointer text-xs font-semibold hover:border-red-900/30 transition-all select-none">
                    <input type="checkbox" className="h-4.5 w-4.5 accent-red-600 rounded cursor-pointer" />
                    <span>{check}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Col 3: Direct Contact Directory */}
            <div className="bg-stone-900/80 border border-red-900/40 p-5 rounded-2xl space-y-4">
              <h3 className="font-extrabold text-sm text-red-500 uppercase tracking-wider border-b border-red-900/30 pb-2">
                Emergency Contacts
              </h3>
              <div className="space-y-2">
                <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-xl flex justify-between items-center">
                  <span className="font-bold text-xs text-white">Code Blue Team Response</span>
                  <span className="font-mono text-red-400 font-extrabold bg-stone-950 px-2.5 py-1 rounded border border-red-900/20">EXT 911</span>
                </div>
                <div className="p-3 bg-stone-950 rounded-xl flex justify-between items-center border border-stone-800">
                  <span className="font-bold text-xs text-stone-300">Chief Radiologist</span>
                  <span className="font-mono text-stone-300 font-bold bg-stone-900 px-2 py-0.5 rounded">EXT 402</span>
                </div>
                <div className="p-3 bg-stone-950 rounded-xl flex justify-between items-center border border-stone-800">
                  <span className="font-bold text-xs text-stone-300">Charge Nurse (Radiology)</span>
                  <span className="font-mono text-stone-300 font-bold bg-stone-900 px-2 py-0.5 rounded">EXT 105</span>
                </div>
                <div className="p-3 bg-stone-950 rounded-xl flex justify-between items-center border border-stone-800">
                  <span className="font-bold text-xs text-stone-300">Poison Control Center</span>
                  <span className="font-mono text-stone-300 font-bold bg-stone-900 px-2 py-0.5 rounded">1-800-222-1222</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Global Search Command Palette (spotlight dialogue) */}
      {isCommandPaletteOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-55 flex items-start justify-center pt-20 px-4">
          <div className="bg-card border border-border w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden animate-fade-in select-none">
            {/* Palette Input */}
            <div className="p-4 border-b border-border flex items-center gap-3">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                autoFocus
                type="text"
                placeholder="Type a command or page name..."
                className="flex-1 bg-transparent text-sm focus:outline-none text-foreground font-semibold"
                onKeyDown={(e) => {
                  if (e.key === "Escape") setIsCommandPaletteOpen(false);
                }}
              />
              <button 
                onClick={() => setIsCommandPaletteOpen(false)}
                className="text-[10px] bg-secondary px-2 py-0.5 rounded border border-border text-muted font-bold cursor-pointer"
              >
                ESC
              </button>
            </div>

            {/* Menu options */}
            <div className="p-2 max-h-[300px] overflow-y-auto space-y-0.5 text-xs font-semibold">
              <div className="p-2 text-[9px] font-bold text-slate-500 uppercase tracking-wider">Hops & Navigation</div>
              {[
                { name: "Go to Overview Dashboard", path: "/dashboard", icon: Building },
                { name: "Go to AI Knowledge Search", path: "/dashboard/knowledge", icon: Search },
                { name: "Go to Staff Learning Portal", path: "/dashboard/learning", icon: BookOpen },
                { name: "Go to Policies & SOPs Hub", path: "/dashboard/policies", icon: ShieldCheck },
                { name: "Go to Patient Education Hub", path: "/dashboard/patient-education", icon: Volume2 },
                { name: "Go to Knowledge Marketplace", path: "/dashboard/marketplace", icon: Sparkles },
                { name: "Go to Quality Improvement Hub", path: "/dashboard/quality-improvement", icon: TrendingUp },
                { name: "Go to Incident Learning Center", path: "/dashboard/incidents", icon: AlertTriangle },
                { name: "Go to Integration Marketplace", path: "/dashboard/integrations", icon: Settings },
                { name: "Go to Institutional Memory Space", path: "/dashboard/memory", icon: Brain }
              ].map((cmd, index) => {
                const CmdIcon = cmd.icon;
                return (
                  <Link
                    key={index}
                    href={cmd.path}
                    onClick={() => setIsCommandPaletteOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5">
                      <CmdIcon className="h-4 w-4 text-muted-foreground group-hover:text-primary-foreground" />
                      <span>{cmd.name}</span>
                    </div>
                    <span className="text-[10px] font-mono text-muted group-hover:text-primary-foreground">Navigate</span>
                  </Link>
                );
              })}
            </div>
          </div>
          {/* Backdrop click to close */}
          <div 
            onClick={() => setIsCommandPaletteOpen(false)}
            className="fixed inset-0 -z-10"
          />
        </div>
      )}
    </div>
  );
}
