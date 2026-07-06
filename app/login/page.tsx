"use client";

import React, { useState, useTransition } from "react";
import { loginUserAction } from "../../lib/auth-actions";
import { 
  Activity, 
  Lock, 
  Mail, 
  UserCheck, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  Loader2,
  FileText
} from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("••••••••"); // Pre-filled visual password
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    startTransition(async () => {
      const res = await loginUserAction(email);
      if (res && res.error) {
        setError(res.error);
      }
    });
  };

  const handleQuickSelect = (testEmail: string) => {
    setEmail(testEmail);
    setError(null);
    startTransition(async () => {
      const res = await loginUserAction(testEmail);
      if (res && res.error) {
        setError(res.error);
      }
    });
  };

  const testAccounts = [
    { name: "Dr. Sarah Jenkins", role: "Administrator", email: "admin@medknow.com", color: "border-purple-500/20 hover:border-purple-500/60 bg-purple-500/5 text-purple-600 dark:text-purple-400" },
    { name: "Dr. Robert Chen", role: "Clinician / Doctor", email: "doctor@medknow.com", color: "border-teal-500/20 hover:border-teal-500/60 bg-teal-500/5 text-teal-600 dark:text-teal-400" },
    { name: "Nurse Emily Taylor", role: "Nursing Staff", email: "nurse@medknow.com", color: "border-blue-500/20 hover:border-blue-500/60 bg-blue-500/5 text-blue-600 dark:text-blue-400" },
    { name: "John Doe", role: "Administrative Staff", email: "staff@medknow.com", color: "border-amber-500/20 hover:border-amber-500/60 bg-amber-500/5 text-amber-600 dark:text-amber-400" },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background text-foreground font-sans">
      {/* Left Pane - Login Form */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-20 xl:px-24 bg-card/20 relative">
        <div className="absolute top-8 left-8 flex items-center gap-2">
          <Activity className="h-6 w-6 text-primary animate-pulse" />
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            CareDocs
          </span>
        </div>

        <div className="mx-auto w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight">Sign In</h2>
            <p className="text-muted text-sm mt-2">
              Enter your clinical credentials to access your organization's knowledge base.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-xl">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.com"
                  disabled={isPending}
                  className="w-full bg-secondary/20 border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
                  Password
                </label>
                <a href="#" className="text-xs text-primary hover:underline font-medium">Forgot?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isPending}
                  className="w-full bg-secondary/20 border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all disabled:opacity-50"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg disabled:opacity-75"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Selection for Demos */}
          <div className="mt-10 border-t border-border/60 pt-8">
            <div className="flex items-center gap-2 mb-4">
              <UserCheck className="h-4 w-4 text-primary" />
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Quick Role-Based Selection (Demo mode)
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {testAccounts.map((account, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleQuickSelect(account.email)}
                  disabled={isPending}
                  className={`border p-3 rounded-xl text-left transition-all cursor-pointer flex flex-col justify-between group disabled:opacity-50 ${account.color}`}
                >
                  <div>
                    <div className="font-bold text-xs group-hover:underline text-foreground leading-tight">
                      {account.name}
                    </div>
                    <div className="text-[10px] text-muted-foreground font-medium mt-0.5">
                      {account.role}
                    </div>
                  </div>
                  <div className="text-[9px] font-mono text-muted-foreground break-all mt-2 bg-background/50 px-1.5 py-0.5 rounded border border-border/20 self-start">
                    {account.email}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Pane - Visual Hero Panel */}
      <div className="hidden md:flex flex-1 bg-gradient-to-br from-sidebar-background via-[#083344] to-[#115e59] text-sidebar-foreground justify-center items-center relative overflow-hidden px-12 border-l border-sidebar-border">
        {/* Decorative Grid Overlay */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] bg-primary/20 rounded-full blur-[80px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] bg-accent/20 rounded-full blur-[80px]" />

        <div className="max-w-lg space-y-8 z-10">
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 px-3 py-1 rounded-full text-xs font-semibold text-primary">
            <Sparkles className="h-3 w-3" />
            <span>CareDocs Operating System 2.0</span>
          </div>

          <div className="space-y-4">
            <h3 className="text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              Empowering clinicians with instant, validated answers.
            </h3>
            <p className="text-slate-300 leading-relaxed text-sm lg:text-base">
              Say goodbye to scattered compliance guidelines, clinical handbooks, and paper directories. CareDocs brings secure, instant, active intelligence to healthcare organizations.
            </p>
          </div>

          {/* Testimonial Box */}
          <div className="glass border border-slate-700/50 p-6 rounded-2xl relative">
            <p className="text-slate-300 text-xs italic leading-relaxed">
              "CareDocs reduced our new nurse onboarding time from 3 weeks to under 4 days. Being able to ask questions directly in natural language and get cited compliance answers from our approved guidelines is a game changer."
            </p>
            <div className="flex items-center gap-3 mt-4">
              <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                SH
              </div>
              <div>
                <div className="font-bold text-xs">Sarah H., MSN, RN</div>
                <div className="text-[10px] text-slate-400">Chief Nurse Executive, CareDocs Health Group</div>
              </div>
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-1.5 text-[10px] text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full font-mono">
              <ShieldCheck className="h-3 w-3" /> HIPAA SECURE
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
