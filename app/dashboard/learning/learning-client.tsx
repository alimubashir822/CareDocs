"use client";

import React, { useState, useTransition } from "react";
import { issueCertificateAction } from "../../../lib/learning-actions";
import { SessionUser } from "../../../lib/auth-actions";
import { 
  BookOpen, 
  GraduationCap, 
  CheckCircle, 
  Award, 
  ArrowRight, 
  PlayCircle,
  FileText,
  Clock,
  ChevronLeft,
  CheckCircle2,
  X,
  Printer,
  Download,
  AlertCircle
} from "lucide-react";

type Question = {
  id: string;
  question: string;
  optionsJson: string; // JSON string array
  correctAnswerIndex: number;
};

type QuizType = {
  id: string;
  title: string;
  passingScore: number;
  questions: Question[];
};

type LessonType = {
  id: string;
  title: string;
  content: string;
  order: number;
};

type CourseType = {
  id: string;
  title: string;
  description: string;
  coverImage: string | null;
  estimatedTime: string;
  lessons: LessonType[];
  quizzes: QuizType[];
};

type CertificateType = {
  id: string;
  serialNumber: string;
  issuedAt: Date;
  expiresAt: Date | null;
  course: { title: string };
};

type LearningClientProps = {
  user: SessionUser;
  initialCourses: any[];
  initialCertificates: any[];
};

export default function LearningClient({ user, initialCourses, initialCertificates }: LearningClientProps) {
  const [courses, setCourses] = useState<CourseType[]>(initialCourses as CourseType[]);
  const [certificates, setCertificates] = useState<CertificateType[]>(initialCertificates as CertificateType[]);
  
  // Navigation states
  const [selectedCourse, setSelectedCourse] = useState<CourseType | null>(null);
  const [activeLessonIdx, setActiveLessonIdx] = useState<number | null>(null);
  const [activeQuiz, setActiveQuiz] = useState<QuizType | null>(null);
  
  // Quiz taking states
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [quizPassed, setQuizPassed] = useState<boolean | null>(null);
  
  // Certificate view state
  const [activeCertificate, setActiveCertificate] = useState<CertificateType | null>(null);
  
  const [isPending, startTransition] = useTransition();

  const handleStartCourse = (course: CourseType) => {
    setSelectedCourse(course);
    setActiveLessonIdx(0);
    setActiveQuiz(null);
  };

  const handleStartQuiz = (quiz: QuizType) => {
    setActiveQuiz(quiz);
    setCurrentQuestionIdx(0);
    setSelectedAnswers({});
    setQuizScore(null);
    setQuizPassed(null);
  };

  const handleSelectAnswer = (qIdx: number, oIdx: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [qIdx]: oIdx,
    }));
  };

  const handleSubmitQuiz = () => {
    if (!activeQuiz) return;
    
    let correctCount = 0;
    activeQuiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswerIndex) {
        correctCount++;
      }
    });

    const percentScore = Math.round((correctCount / activeQuiz.questions.length) * 100);
    const passed = percentScore >= activeQuiz.passingScore;

    setQuizScore(percentScore);
    setQuizPassed(passed);

    // If passed, issue certificate on the database!
    if (passed && selectedCourse) {
      startTransition(async () => {
        const res = await issueCertificateAction(selectedCourse.id);
        if (res && res.certificate) {
          // Add to local certificate state list
          const certPayload: CertificateType = {
            id: res.certificate.id,
            serialNumber: res.certificate.serialNumber,
            issuedAt: new Date(res.certificate.issuedAt),
            expiresAt: res.certificate.expiresAt ? new Date(res.certificate.expiresAt) : null,
            course: { title: selectedCourse.title }
          };
          
          setCertificates(prev => {
            if (prev.some(c => c.serialNumber === certPayload.serialNumber)) return prev;
            return [...prev, certPayload];
          });
        }
      });
    }
  };

  // Helper to check if a user has completed a course (earned its certificate)
  const isCourseCompleted = (courseId: string) => {
    return certificates.some(cert => {
      // Find course title match or if we check database relations, but checking by course titles is safe here
      return cert.course.title === courses.find(c => c.id === courseId)?.title;
    });
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* 1. Main Directory View */}
      {!selectedCourse && !activeQuiz && (
        <div className="grid md:grid-cols-3 gap-8">
          {/* Courses List */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">Staff Learning Hub</h2>
              <p className="text-muted text-sm mt-1">
                Access your mandatory clinical training, complete assessments, and maintain compliance certifications.
              </p>
            </div>

            <div className="space-y-4">
              {courses.map((course) => {
                const completed = isCourseCompleted(course.id);
                return (
                  <div 
                    key={course.id}
                    className="bg-card border border-border rounded-2xl p-6 flex flex-col sm:flex-row justify-between gap-6 card-glow"
                  >
                    <div className="space-y-2 flex-grow">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-primary/10 border border-primary/20 text-primary font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Compliance Course
                        </span>
                        {completed && (
                          <span className="text-[10px] bg-success/15 border border-success/30 text-success font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" /> Passed
                          </span>
                        )}
                      </div>
                      <h3 className="font-extrabold text-base leading-snug">{course.title}</h3>
                      <p className="text-xs text-muted leading-relaxed max-w-xl">{course.description}</p>
                      
                      <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-semibold pt-2">
                        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {course.estimatedTime}</span>
                        <span className="flex items-center gap-1"><FileText className="h-3.5 w-3.5" /> {course.lessons.length} lessons</span>
                      </div>
                    </div>

                    <div className="flex sm:flex-col justify-end items-end self-end sm:self-center">
                      <button
                        onClick={() => handleStartCourse(course)}
                        className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-sm
                          ${completed 
                            ? "bg-secondary text-secondary-foreground hover:bg-secondary/80" 
                            : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
                      >
                        {completed ? "Review Course" : "Start Learning"}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Certificates Panel */}
          <div className="space-y-6">
            <div>
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Award className="h-4.5 w-4.5 text-primary" /> Active Certifications
              </h3>
              <p className="text-xs text-muted mt-1">Your verified certificates for compliance audits.</p>
            </div>

            <div className="bg-card border border-border p-5 rounded-2xl space-y-4">
              {certificates.length > 0 ? (
                certificates.map((cert) => (
                  <div 
                    key={cert.id}
                    onClick={() => setActiveCertificate(cert)}
                    className="border border-border p-3.5 rounded-xl hover:border-primary/40 transition-all cursor-pointer bg-secondary/15 flex justify-between items-center group"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="font-bold text-xs truncate group-hover:underline text-foreground">{cert.course.title}</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5 font-mono">Serial: {cert.serialNumber}</div>
                    </div>
                    <Award className="h-5 w-5 text-amber-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-muted">
                  <Award className="h-8 w-8 mx-auto opacity-30 mb-2" />
                  <p className="text-xs font-semibold">No certifications earned yet.</p>
                  <p className="text-[10px] mt-1">Complete a course quiz to earn your credentials.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. Course Lesson Player View */}
      {selectedCourse && activeLessonIdx !== null && (
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => { setSelectedCourse(null); setActiveLessonIdx(null); }}
              className="p-2 hover:bg-secondary border border-border rounded-xl text-muted hover:text-foreground cursor-pointer"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted leading-none">Course Player</h4>
              <h2 className="text-lg font-extrabold text-foreground mt-1">{selectedCourse.title}</h2>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {/* Left side list of lessons */}
            <div className="space-y-1 bg-card border border-border p-3 rounded-2xl h-fit">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground px-2 block mb-3">Lessons</span>
              {selectedCourse.lessons.map((les, idx) => (
                <button
                  key={les.id}
                  onClick={() => { setActiveLessonIdx(idx); setActiveQuiz(null); }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-2
                    ${idx === activeLessonIdx && !activeQuiz
                      ? "bg-primary/10 text-primary border border-primary/20" 
                      : "hover:bg-secondary/40 text-muted-foreground border border-transparent"
                    }`}
                >
                  <PlayCircle className="h-4 w-4" />
                  <span className="truncate">{les.title}</span>
                </button>
              ))}

              {/* Assessment link */}
              {selectedCourse.quizzes.map((quiz) => (
                <button
                  key={quiz.id}
                  onClick={() => handleStartQuiz(quiz)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold transition-all mt-4 border cursor-pointer flex items-center justify-between
                    ${activeQuiz && activeQuiz.id === quiz.id
                      ? "bg-amber-500/10 text-amber-600 border-amber-500/25" 
                      : "bg-secondary/40 hover:bg-amber-500/5 text-slate-700 dark:text-slate-300 hover:text-amber-500 border-border/80 hover:border-amber-500/25"
                    }`}
                >
                  <span className="flex items-center gap-2">
                    <GraduationCap className="h-4.5 w-4.5" />
                    Assessment Quiz
                  </span>
                  {isCourseCompleted(selectedCourse.id) && <CheckCircle2 className="h-4 w-4 text-success" />}
                </button>
              ))}
            </div>

            {/* Right side active lesson panel */}
            <div className="md:col-span-3 bg-card border border-border p-6 md:p-8 rounded-2xl flex flex-col justify-between min-h-[380px]">
              {!activeQuiz ? (
                <>
                  <div className="space-y-4 font-sans">
                    <h3 className="text-xl font-extrabold text-foreground border-b border-border/50 pb-3">
                      {selectedCourse.lessons[activeLessonIdx].title}
                    </h3>
                    <div 
                      className="prose text-foreground max-w-none text-sm leading-relaxed dark:prose-invert"
                      dangerouslySetInnerHTML={{ 
                        __html: selectedCourse.lessons[activeLessonIdx].content
                          .replace(/\n/g, '<br/>')
                      }}
                    />
                  </div>

                  <div className="mt-8 pt-6 border-t border-border flex justify-end">
                    {activeLessonIdx < selectedCourse.lessons.length - 1 ? (
                      <button
                        onClick={() => setActiveLessonIdx(activeLessonIdx + 1)}
                        className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1"
                      >
                        Next Lesson <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      selectedCourse.quizzes.length > 0 && (
                        <button
                          onClick={() => handleStartQuiz(selectedCourse.quizzes[0])}
                          className="bg-amber-500 text-white hover:bg-amber-600 px-6 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
                        >
                          <GraduationCap className="h-4.5 w-4.5" />
                          Take Certification Quiz
                        </button>
                      )
                    )}
                  </div>
                </>
              ) : (
                /* 3. Quiz Player Block */
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-amber-500 leading-none">Assessment Quiz</h4>
                    <h3 className="text-lg font-extrabold text-foreground mt-1">{activeQuiz.title}</h3>
                    <p className="text-xs text-muted mt-1">Required score to pass: {activeQuiz.passingScore}%</p>
                  </div>

                  {quizPassed === null ? (
                    <>
                      {/* Active Question */}
                      <div className="space-y-4">
                        <div className="text-xs font-bold text-muted">
                          Question {currentQuestionIdx + 1} of {activeQuiz.questions.length}
                        </div>
                        <div className="font-extrabold text-sm text-foreground">
                          {activeQuiz.questions[currentQuestionIdx].question}
                        </div>

                        {/* Options */}
                        <div className="space-y-2 pt-2">
                          {JSON.parse(activeQuiz.questions[currentQuestionIdx].optionsJson).map((opt: string, oIdx: number) => {
                            const selected = selectedAnswers[currentQuestionIdx] === oIdx;
                            return (
                              <button
                                key={oIdx}
                                onClick={() => handleSelectAnswer(currentQuestionIdx, oIdx)}
                                className={`w-full text-left p-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer
                                  ${selected 
                                    ? "bg-primary/10 border-primary text-primary" 
                                    : "bg-secondary/20 hover:bg-secondary/40 border-border text-foreground"}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Navigation buttons inside quiz */}
                      <div className="flex justify-between items-center pt-6 border-t border-border mt-8">
                        <button
                          disabled={currentQuestionIdx === 0}
                          onClick={() => setCurrentQuestionIdx(prev => prev - 1)}
                          className="text-xs font-bold text-muted hover:text-foreground disabled:opacity-30 cursor-pointer"
                        >
                          Previous
                        </button>

                        {currentQuestionIdx < activeQuiz.questions.length - 1 ? (
                          <button
                            disabled={selectedAnswers[currentQuestionIdx] === undefined}
                            onClick={() => setCurrentQuestionIdx(prev => prev + 1)}
                            className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50"
                          >
                            Next Question
                          </button>
                        ) : (
                          <button
                            disabled={selectedAnswers[currentQuestionIdx] === undefined || isPending}
                            onClick={handleSubmitQuiz}
                            className="bg-success text-success-foreground hover:bg-success/90 px-6 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50"
                          >
                            {isPending ? "Submitting..." : "Submit Quiz"}
                          </button>
                        )}
                      </div>
                    </>
                  ) : (
                    /* Quiz Score Result screen */
                    <div className="flex flex-col items-center justify-center text-center py-8 space-y-6">
                      <div className={`p-4 rounded-full border
                        ${quizPassed 
                          ? "bg-success/10 border-success/30 text-success" 
                          : "bg-destructive/10 border-destructive/30 text-destructive"}`}
                      >
                        {quizPassed ? <CheckCircle className="h-12 w-12" /> : <AlertCircle className="h-12 w-12" />}
                      </div>

                      <div>
                        <h4 className="text-xl font-extrabold">{quizPassed ? "Congratulations! You Passed!" : "Assessment Quiz Failed"}</h4>
                        <p className="text-sm mt-1">Your final score: <strong className="text-foreground text-base">{quizScore}%</strong></p>
                      </div>

                      {quizPassed ? (
                        <div className="space-y-4">
                          <p className="text-xs text-muted max-w-sm">
                            Your completion certificate has been generated and validated. You are certified for compliance reporting.
                          </p>
                          <button
                            onClick={() => {
                              // Find the certificate we just issued in the state list
                              const newlyIssued = certificates.find(c => c.course.title === selectedCourse.title);
                              if (newlyIssued) {
                                setActiveCertificate(newlyIssued);
                              }
                            }}
                            className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl text-xs font-bold transition-all inline-flex items-center gap-1.5 shadow-sm"
                          >
                            <Award className="h-4.5 w-4.5" /> View Compliance Certificate
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <p className="text-xs text-muted max-w-sm">
                            You scored below the passing threshold of {activeQuiz.passingScore}%. We recommend reviewing the lesson guides and trying the assessment again.
                          </p>
                          <button
                            onClick={() => handleStartQuiz(activeQuiz)}
                            className="bg-secondary hover:bg-secondary/80 text-secondary-foreground px-6 py-2.5 rounded-xl text-xs font-bold transition-all"
                          >
                            Retry Quiz
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 5. Golden Compliance Certificate Modal Popup */}
      {activeCertificate && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl animate-fade-in relative flex flex-col">
            {/* Control Bar */}
            <div className="p-4 border-b border-border bg-secondary/35 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">MedKnow Certification Authority</span>
              <div className="flex gap-2">
                <button className="p-2 bg-secondary hover:bg-secondary/80 rounded-lg text-muted hover:text-foreground cursor-pointer flex items-center gap-1 text-xs">
                  <Printer className="h-4 w-4" /> Print
                </button>
                <button 
                  onClick={() => setActiveCertificate(null)}
                  className="p-1 hover:bg-secondary rounded-lg text-muted hover:text-foreground cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Certificate Canvas */}
            <div className="p-8 md:p-12 text-center bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.02),transparent)] relative flex flex-col items-center">
              {/* Golden Borders */}
              <div className="absolute inset-4 border-2 border-amber-400/20 pointer-events-none rounded-xl" />
              <div className="absolute inset-5 border border-amber-400/10 pointer-events-none rounded-lg" />

              {/* Award seal icon */}
              <Award className="h-16 w-16 text-amber-500 animate-pulse mb-6" />

              <h2 className="text-2xl md:text-3xl font-serif font-bold text-amber-800 dark:text-amber-300">
                Certificate of Compliance
              </h2>
              <p className="text-[10px] uppercase tracking-widest text-muted font-bold mt-2">
                This is to officially verify that
              </p>
              
              <h3 className="text-xl font-extrabold text-foreground border-b border-border/80 pb-2 px-12 mt-4 font-mono uppercase tracking-wide">
                {user.name}
              </h3>
              
              <p className="text-xs text-muted max-w-md mt-4 leading-relaxed font-sans">
                has successfully completed all lessons and passed the final certification assessment for the course
              </p>

              <h4 className="text-base font-extrabold text-foreground mt-4 leading-snug px-6">
                "{activeCertificate.course.title}"
              </h4>

              <p className="text-[9px] text-muted-foreground font-semibold mt-6 leading-relaxed">
                issued by **{user.orgName}** on **{activeCertificate.issuedAt.toLocaleDateString()}** <br/>
                and is active for regulatory compliance reporting.
              </p>

              {/* Certificate Verification Code & Ribbon */}
              <div className="mt-8 border-t border-border/60 pt-6 flex justify-between items-center w-full max-w-md text-[10px] text-muted-foreground font-mono">
                <div>
                  <div>ID: {activeCertificate.serialNumber}</div>
                  <div className="text-[8px] text-muted mt-0.5">Expires: {activeCertificate.expiresAt?.toLocaleDateString() || "N/A"}</div>
                </div>
                <div className="bg-success/10 border border-success/20 text-success text-[8px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> VERIFIED COMPLIANCE
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
