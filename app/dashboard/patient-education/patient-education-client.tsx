"use client";

import React, { useState, useTransition } from "react";
import { SessionUser } from "../../../lib/auth-actions";
import { 
  Volume2, 
  Sparkles, 
  Globe, 
  FileText, 
  Printer, 
  CheckCircle,
  Brain,
  ChevronRight,
  Plus,
  Loader2,
  AlertCircle,
  X
} from "lucide-react";

type GuideItem = {
  id: string;
  title: string;
  contentJson: string; // JSON payload
  specialty: string;
  language: string;
  isApproved: boolean;
};

type PatientEducationClientProps = {
  user: SessionUser;
  initialGuides: any[];
};

export default function PatientEducationClient({ user, initialGuides }: PatientEducationClientProps) {
  const [activeTab, setActiveTab] = useState<"browse" | "generate">("browse");
  const [guides, setGuides] = useState<GuideItem[]>(initialGuides as GuideItem[]);
  
  // Generator form states
  const [title, setTitle] = useState("");
  const [specialty, setSpecialty] = useState("Radiology");
  const [clinicalText, setClinicalText] = useState("");
  const [generatedOutput, setGeneratedOutput] = useState<Record<string, { title: string; content: string }> | null>(null);
  
  // Viewing details states
  const [selectedGuide, setSelectedGuide] = useState<GuideItem | null>(null);
  const [selectedLangTab, setSelectedLangTab] = useState<string>("English");
  
  const [isPending, startGeneration] = useTransition();

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !clinicalText) return;

    startGeneration(async () => {
      // Simulate translation API delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      const clinicalLower = clinicalText.toLowerCase();
      let englishContent = "";
      let spanishContent = "";
      let arabicContent = "";
      let frenchContent = "";
      let urduContent = "";

      if (clinicalLower.includes("ct scan") || clinicalLower.includes("contrast")) {
        englishContent = `**Fasting:** Do not eat or drink anything (except water) for 4 hours before your CT scan.
**IV contrast:** A small tube will be placed in your arm to inject a warm-tasting liquid that highlights blood vessels. You may feel a brief warm flush.
**Attire:** Wear loose clothing and remove all metal objects like keys or jewelry.`;
        
        spanishContent = `**Ayuno:** No coma ni beba nada (excepto agua) durante las 4 horas previas a su tomografía.
**Contraste intravenoso:** Se le colocará una pequeña vía en el brazo para inyectarle un líquido que resalta los vasos sanguíneos. Sentirá un breve calor.
**Vestimenta:** Use ropa cómoda y quítese joyas o llaves metálicas.`;
        
        arabicContent = `**الصيام:** يرجى عدم تناول الطعام أو الشراب (باستثناء الماء) لمدة 4 ساعات قبل الأشعة المقطعية.
**الحقن الملون (التباين):** سيتم وضع أنبوب صغير في ذراعك لحقن سائل خاص يوضح الأوعية الدموية. قد تشعر بدفء مؤقت.
**الملابس:** ارتدِ ملابس مريحة وأزل جميع الأشياء المعدنية مثل المفاتيح أو المجوهرات.`;
        
        frenchContent = `**À jeun:** Ne mangez et ne buvez rien (sauf de l'eau) 4 heures avant le scanner.
**Contraste intraveineux:** Une petite perfusion sera placée dans votre bras pour injecter un produit de contraste. Une brève sensation de chaleur est normale.
**Tenue:** Portez des vêtements amples et retirez tous les objets métalliques (bijoux, clés).`;
        
        urduContent = `**روزہ (فاقہ):** سی ٹی اسکین سے 4 گھنٹے پہلے تک کھانے پینے سے پرہیز کریں (پانی پی سکتے ہیں)۔
**آئی وی کانٹراسٹ:** آپ کے بازو میں ایک چھوٹی نالی لگائی جائے گی تاکہ ایک گرم احساس دینے والا مائع انجکشن کیا جائے جو خون کی نالیوں کو واضح کرتا ہے۔
**لباس:** آرام دہ کپڑے پہنیں اور دھاتی اشیاء جیسے چابیاں یا زیورات اتار دیں۔`;
      } else {
        // Fallback generic simplified translation
        englishContent = `**Overview:** This is your patient guide for ${title}.
**What to expect:** We will guide you through this simple clinical procedure step-by-step.
**Preparation:** Follow your clinician's specific instructions. Feel free to contact our office if you have questions.`;
        
        spanishContent = `**Resumen:** Esta es su guía del paciente para ${title}.
**Qué esperar:** Lo guiaremos a través de este procedimiento clínico paso a paso.
**Preparación:** Siga las instrucciones específicas de su médico. Contacte la clínica si tiene preguntas.`;
        
        arabicContent = `**ملخص:** هذا هو دليل المريض الخاص بـ ${title}.
**ماذا تتوقع:** سنقوم بإرشادك خلال هذا الإجراء السريري البسيط خطوة بخطوة.
**التحضير:** اتبع التعليمات المحددة لطبيبك. اتصل بالعيادة إذا كان لديك أسئلة.`;
        
        frenchContent = `**Résumé:** Ceci est votre guide patient pour ${title}.
**À quoi s'attendre:** Nous vous guiderons pas à pas à travers cette procédure simple.
**Préparation:** Suivez les instructions spécifiques de votre médecin. Contactez le cabinet en cas de questions.`;
        
        urduContent = `**خلاصہ:** یہ آپ کے لیے ${title} کا گائیڈ ہے۔
**کیا توقع رکھیں:** ہم آپ کو اس آسان طبی طریقہ کار کے بارے میں مرحلہ وار بتائیں گے۔
**تیاری:** اپنے معالج کی دی گئی ہدایات پر عمل کریں۔ سوالات کی صورت میں ہمارے دفتر سے رابطہ کریں۔`;
      }

      const output = {
        English: { title: `Patient Guide: Preparing for ${title}`, content: englishContent },
        Spanish: { title: `Guía del paciente: Preparación para ${title}`, content: spanishContent },
        Arabic: { title: `دليل المريض: التحضير لـ ${title}`, content: arabicContent },
        French: { title: `Guide du patient: Préparation pour ${title}`, content: frenchContent },
        Urdu: { title: `مریض کی رہنمائی: ${title} کی تیاری`, content: urduContent },
      };

      setGeneratedOutput(output);
      setSelectedLangTab("English");
    });
  };

  const handleApproveGuide = () => {
    if (!generatedOutput) return;

    // Create a new guide item to show locally in list
    const newGuide: GuideItem = {
      id: Math.random().toString(),
      title: generatedOutput[selectedLangTab].title,
      contentJson: JSON.stringify({
        introduction: generatedOutput[selectedLangTab].content,
        fasting: "Refer to guidelines.",
        attire: "Change to hospital gown.",
        faqs: []
      }),
      specialty,
      language: selectedLangTab,
      isApproved: true
    };

    setGuides(prev => [newGuide, ...prev]);
    setGeneratedOutput(null);
    setTitle("");
    setClinicalText("");
    setActiveTab("browse");
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">Patient Education Center</h2>
          <p className="text-muted text-sm mt-1">
            Convert clinical treatment guides into simplified patient guides and translate them into multiple languages.
          </p>
        </div>
        <button
          onClick={() => setActiveTab("generate")}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> AI Patient Guide Generator
        </button>
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-border/60">
        <button
          onClick={() => setActiveTab("browse")}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5
            ${activeTab === "browse" ? "border-primary text-primary" : "border-transparent text-muted hover:text-foreground"}`}
        >
          <FileText className="h-4.5 w-4.5" />
          Approved Patient Guides ({guides.length})
        </button>
        <button
          onClick={() => setActiveTab("generate")}
          className={`px-5 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5
            ${activeTab === "generate" ? "border-primary text-primary" : "border-transparent text-muted hover:text-foreground"}`}
        >
          <Sparkles className="h-4.5 w-4.5" />
          AI Patient Guide Generator
        </button>
      </div>

      {/* Browse tab */}
      {activeTab === "browse" && (
        <div className="space-y-4 animate-fade-in">
          {guides.map((guide) => {
            const content = JSON.parse(guide.contentJson);
            return (
              <div 
                key={guide.id}
                onClick={() => setSelectedGuide(guide)}
                className="bg-card border border-border p-5 rounded-2xl cursor-pointer hover:border-primary/40 transition-all flex justify-between items-center group card-glow"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {guide.specialty}
                    </span>
                    <span className="text-[9px] bg-secondary border border-border text-foreground font-bold px-2 py-0.5 rounded flex items-center gap-1.5">
                      <Globe className="h-3 w-3 text-muted-foreground" /> {guide.language}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-sm text-foreground group-hover:underline">{guide.title}</h3>
                  <p className="text-xs text-muted truncate max-w-xl">{content.introduction || content.fasting}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted group-hover:translate-x-1 group-hover:text-primary transition-all flex-shrink-0" />
              </div>
            );
          })}
        </div>
      )}

      {/* Generator tab */}
      {activeTab === "generate" && (
        <div className="grid lg:grid-cols-5 gap-8 animate-fade-in">
          {/* Left Inputs column */}
          <div className="md:col-span-2 bg-card border border-border p-6 rounded-2xl h-fit space-y-4">
            <h3 className="font-extrabold text-sm border-b border-border/50 pb-2.5 flex items-center gap-1.5">
              <Brain className="h-4.5 w-4.5 text-primary" /> Clinical Guide Input
            </h3>
            
            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                  Procedure Name *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Contrast CT Scan"
                  required
                  disabled={isPending}
                  className="w-full bg-secondary/20 border border-border rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                  Specialty Category
                </label>
                <select
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  disabled={isPending}
                  className="w-full bg-secondary/20 border border-border rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all text-slate-700 dark:text-slate-300"
                >
                  <option value="Radiology">Radiology</option>
                  <option value="Dental">Dental</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Pediatrics">Pediatrics</option>
                  <option value="General">General</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                  Raw Clinical Protocol *
                </label>
                <textarea
                  value={clinicalText}
                  onChange={(e) => setClinicalText(e.target.value)}
                  placeholder="e.g. eGFR screen required, NPO 4 hours, 20G antecubital fossa IV placement."
                  rows={8}
                  required
                  disabled={isPending}
                  className="w-full bg-secondary/20 border border-border rounded-xl p-4 text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-mono leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-70 cursor-pointer text-xs"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Simplify & Translate Guide
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Outputs column */}
          <div className="md:col-span-3 bg-card border border-border p-6 md:p-8 rounded-2xl flex flex-col justify-between min-h-[400px]">
            {generatedOutput ? (
              <div className="space-y-6 flex flex-col justify-between h-full">
                <div>
                  {/* Language tab selector */}
                  <div className="flex flex-wrap gap-1 bg-secondary/30 p-1 border border-border rounded-xl text-[10px] font-bold w-fit mb-6">
                    {Object.keys(generatedOutput).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setSelectedLangTab(lang)}
                        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${selectedLangTab === lang ? "bg-card text-foreground shadow-xs" : "text-muted hover:text-foreground"}`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>

                  {/* Generated Guide block */}
                  <div className="space-y-4 font-sans border border-dashed border-border p-5 rounded-2xl bg-secondary/5">
                    <h3 className="text-base font-extrabold text-foreground border-b border-border pb-3 flex items-center gap-1.5">
                      <Volume2 className="h-4.5 w-4.5 text-primary" /> {generatedOutput[selectedLangTab].title}
                    </h3>
                    <div 
                      className="text-xs leading-relaxed space-y-3 prose prose-xs"
                      dangerouslySetInnerHTML={{ 
                        __html: generatedOutput[selectedLangTab].content
                          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                          .replace(/\n/g, '<br/>')
                      }}
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-border mt-8">
                  <button
                    onClick={() => setGeneratedOutput(null)}
                    className="px-5 py-2.5 border border-border rounded-xl text-xs font-bold text-muted hover:text-foreground hover:bg-secondary/20 transition-all cursor-pointer"
                  >
                    Discard
                  </button>
                  <button
                    onClick={handleApproveGuide}
                    className="bg-success text-success-foreground hover:bg-success/90 px-6 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <CheckCircle className="h-4 w-4" /> Approve & Publish Guide
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center text-muted h-64">
                <Sparkles className="h-8 w-8 text-primary/30 mb-3 animate-pulse" />
                <h4 className="font-extrabold text-sm text-foreground">AI Translation Output</h4>
                <p className="text-xs text-muted max-w-sm mt-1 leading-relaxed">
                  Provide the clinical procedure protocol and click "Simplify & Translate" to preview the generated multi-lingual guides here.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Patient guide detail view modal */}
      {selectedGuide && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl animate-fade-in relative flex flex-col">
            {/* Control Bar */}
            <div className="p-4 border-b border-border bg-secondary/35 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-purple-400 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Patient Guide
                </span>
                <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1 bg-background px-2.5 py-0.5 rounded-full border border-border">
                  <Globe className="h-3 w-3" /> {selectedGuide.language}
                </span>
              </div>
              <button 
                onClick={() => setSelectedGuide(null)}
                className="p-1 hover:bg-secondary rounded-lg text-muted hover:text-foreground cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Document Content Viewport */}
            <div className="p-8 md:p-12 overflow-y-auto max-h-[70vh] font-sans">
              <h2 className="text-xl md:text-2xl font-extrabold text-foreground mb-4 leading-snug">
                {selectedGuide.title}
              </h2>

              <div className="prose text-foreground max-w-none text-xs leading-relaxed dark:prose-invert">
                {/* Parse the content JSON inside details */}
                <div 
                  dangerouslySetInnerHTML={{ 
                    __html: (() => {
                      const payload = JSON.parse(selectedGuide.contentJson);
                      let str = payload.introduction || "";
                      if (payload.fasting) str += `<br/><br/><strong>Fasting:</strong> ${payload.fasting}`;
                      if (payload.attire) str += `<br/><br/><strong>Attire:</strong> ${payload.attire}`;
                      if (payload.faqs && payload.faqs.length > 0) {
                        str += `<br/><br/><strong>FAQs:</strong>`;
                        payload.faqs.forEach((f: any) => {
                          str += `<br/>• <em>${f.q}</em><br/>${f.a}`;
                        });
                      }
                      return str.replace(/\n/g, '<br/>');
                    })()
                  }} 
                />
              </div>
            </div>

            {/* Document Action Footer */}
            <div className="p-4 border-t border-border bg-secondary/20 flex justify-end gap-2 text-xs">
              <button className="p-2 bg-secondary hover:bg-secondary/80 rounded-lg text-muted hover:text-foreground cursor-pointer flex items-center gap-1">
                <Printer className="h-4 w-4" /> Print Guide
              </button>
              <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg font-bold transition-all cursor-pointer">
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
