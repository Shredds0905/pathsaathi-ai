import { useState, useEffect } from "react";
import {
  Play, Clock, Star, BookOpen, CheckCircle2,
  Search, X, ChevronRight, Users, Lock,
  PlayCircle, FileText, Zap, ArrowLeft, Circle,
} from "lucide-react";
import {
  getEnrolled, enroll as storageEnroll, isLessonDone,
  markLessonDone, courseProgress,
} from "../lib/store";

// ── Types ─────────────────────────────────────────────────────────────────────
type LessonType = "video" | "reading" | "quiz";
type Lesson = { id: string; title: string; type: LessonType; duration: string; youtubeId?: string };
type Course = {
  id: number; title: string; description: string; category: string;
  duration: string; lessons: Lesson[]; rating: number; students: string;
  level: "Beginner" | "Intermediate" | "Advanced"; emoji: string; tags: string[];
  color: string; accent: string;
};

// ── All lessons start at done:false — progress comes only from user action ────
const ALL_COURSES: Course[] = [
  {
    id: 1, emoji: "🌐", title: "Introduction to Web Development",
    description: "Learn HTML, CSS and JavaScript from absolute scratch. Perfect for complete beginners with no coding experience.",
    category: "Technology", duration: "6 weeks", rating: 4.8, students: "12.4k",
    level: "Beginner", tags: ["HTML", "CSS", "JavaScript"],
    color: "from-blue-900/40 to-indigo-900/30", accent: "#3b82f6",
    lessons: [
      { id: "1-1", title: "What is the Web & How it Works", type: "video", duration: "8 min", youtubeId: "PkZNo7MFNFg" },
      { id: "1-2", title: "Setting Up Your Code Editor", type: "video", duration: "5 min", youtubeId: "O6P86uwfdR0" },
      { id: "1-3", title: "HTML Basics — Tags & Structure", type: "reading", duration: "12 min" },
      { id: "1-4", title: "Building Your First Web Page", type: "video", duration: "15 min", youtubeId: "pQN-pnXPaVg" },
      { id: "1-5", title: "CSS Fundamentals — Selectors & Properties", type: "video", duration: "18 min", youtubeId: "1Rs2ND1ryYc" },
      { id: "1-6", title: "CSS Box Model & Layout", type: "reading", duration: "10 min" },
      { id: "1-7", title: "HTML & CSS Quiz", type: "quiz", duration: "10 min" },
      { id: "1-8", title: "Flexbox Layout", type: "video", duration: "20 min" },
      { id: "1-9", title: "CSS Grid Layout", type: "video", duration: "20 min" },
      { id: "1-10", title: "Responsive Design & Media Queries", type: "reading", duration: "12 min" },
      { id: "1-11", title: "Introduction to JavaScript", type: "video", duration: "15 min" },
      { id: "1-12", title: "Variables, Data Types & Operators", type: "video", duration: "18 min" },
      { id: "1-13", title: "Functions & Control Flow", type: "video", duration: "20 min" },
      { id: "1-14", title: "DOM Manipulation", type: "video", duration: "22 min" },
      { id: "1-15", title: "Events & Interactivity", type: "reading", duration: "15 min" },
      { id: "1-16", title: "JavaScript Arrays & Objects", type: "video", duration: "18 min" },
      { id: "1-17", title: "Fetch API & Async JavaScript", type: "video", duration: "25 min" },
      { id: "1-18", title: "Building a Weather App Project", type: "video", duration: "40 min" },
      { id: "1-19", title: "Mid-Course Quiz", type: "quiz", duration: "15 min" },
      { id: "1-20", title: "Introduction to React.js", type: "video", duration: "20 min" },
      { id: "1-21", title: "React Components & Props", type: "reading", duration: "15 min" },
      { id: "1-22", title: "State Management in React", type: "video", duration: "25 min" },
      { id: "1-23", title: "React Hooks — useEffect & Custom Hooks", type: "video", duration: "22 min" },
      { id: "1-24", title: "Final Project — Portfolio Website", type: "video", duration: "60 min" },
    ],
  },
  {
    id: 2, emoji: "🐍", title: "Python Programming Basics",
    description: "Master Python — the most beginner-friendly language used in AI, data science, and web backends.",
    category: "Technology", duration: "4 weeks", rating: 4.9, students: "18.2k",
    level: "Beginner", tags: ["Python", "Programming"],
    color: "from-green-900/40 to-emerald-900/30", accent: "#10b981",
    lessons: [
      { id: "2-1", title: "Why Python? Installing & Setup", type: "video", duration: "8 min", youtubeId: "kqtD5dpn9C8" },
      { id: "2-2", title: "Python Syntax & Variables", type: "reading", duration: "10 min" },
      { id: "2-3", title: "Data Types — Strings, Numbers, Booleans", type: "video", duration: "15 min", youtubeId: "vEQ8CXFWLZU" },
      { id: "2-4", title: "Lists & Tuples", type: "video", duration: "18 min", youtubeId: "W8KRzm-HUcc" },
      { id: "2-5", title: "Dictionaries & Sets", type: "reading", duration: "12 min" },
      { id: "2-6", title: "Conditionals & Loops", type: "video", duration: "20 min", youtubeId: "DZwmZ8Usvnk" },
      { id: "2-7", title: "Functions & Modules", type: "video", duration: "22 min", youtubeId: "9Os0o3wzS_I" },
      { id: "2-8", title: "File Reading & Writing", type: "reading", duration: "14 min" },
      { id: "2-9", title: "Error Handling & Exceptions", type: "video", duration: "16 min", youtubeId: "NIWwJbo-9_8" },
      { id: "2-10", title: "Python Quiz 1", type: "quiz", duration: "10 min" },
      { id: "2-11", title: "Object-Oriented Programming Basics", type: "video", duration: "25 min" },
      { id: "2-12", title: "NumPy & Pandas Introduction", type: "reading", duration: "18 min" },
      { id: "2-13", title: "Building a Calculator App", type: "video", duration: "30 min" },
      { id: "2-14", title: "Final Project — Data Analyzer", type: "video", duration: "45 min" },
      { id: "2-15", title: "Final Quiz & Certification", type: "quiz", duration: "15 min" },
    ],
  },
  {
    id: 3, emoji: "💻", title: "Digital Literacy & Internet Basics",
    description: "Get comfortable with computers, internet, email, online banking, and staying safe online.",
    category: "Life Skills", duration: "2 weeks", rating: 4.7, students: "32.1k",
    level: "Beginner", tags: ["Basics", "Internet", "Safety"],
    color: "from-purple-900/40 to-fuchsia-900/30", accent: "#8b5cf6",
    lessons: [
      { id: "3-1", title: "Understanding Computers & Smartphones", type: "video", duration: "10 min" },
      { id: "3-2", title: "Using the Internet Safely", type: "reading", duration: "8 min" },
      { id: "3-3", title: "Creating & Using Email", type: "video", duration: "12 min" },
      { id: "3-4", title: "Online Banking & UPI Payments", type: "video", duration: "15 min" },
      { id: "3-5", title: "Spotting Scams & Fake News", type: "reading", duration: "10 min" },
      { id: "3-6", title: "Google Drive & Cloud Storage", type: "video", duration: "14 min" },
      { id: "3-7", title: "Video Calling — Zoom & Google Meet", type: "video", duration: "12 min" },
      { id: "3-8", title: "Digital Privacy Best Practices", type: "reading", duration: "8 min" },
      { id: "3-9", title: "Government e-Services (DigiLocker, Aadhaar)", type: "video", duration: "16 min" },
      { id: "3-10", title: "Final Quiz — Digital Citizen", type: "quiz", duration: "10 min" },
    ],
  },
  {
    id: 4, emoji: "⚛️", title: "React.js for Beginners",
    description: "Build modern web apps with React — the most in-demand frontend skill in India's tech market.",
    category: "Technology", duration: "8 weeks", rating: 4.9, students: "9.8k",
    level: "Intermediate", tags: ["React", "JavaScript", "Frontend"],
    color: "from-cyan-900/40 to-blue-900/30", accent: "#06b6d4",
    lessons: [
      { id: "4-1", title: "What is React & Why Use It?", type: "video", duration: "10 min" },
      { id: "4-2", title: "Setting Up React with Vite", type: "video", duration: "12 min" },
      { id: "4-3", title: "JSX & Component Basics", type: "reading", duration: "15 min" },
      { id: "4-4", title: "Props & Data Flow", type: "video", duration: "18 min" },
      { id: "4-5", title: "State & useState Hook", type: "video", duration: "22 min" },
      { id: "4-6", title: "useEffect & Lifecycle", type: "video", duration: "20 min" },
      { id: "4-7", title: "Lists, Keys & Conditional Rendering", type: "reading", duration: "12 min" },
      { id: "4-8", title: "Forms & Event Handling", type: "video", duration: "18 min" },
      { id: "4-9", title: "React Router — Multiple Pages", type: "video", duration: "25 min" },
      { id: "4-10", title: "Fetching Data from APIs", type: "video", duration: "22 min" },
      { id: "4-11", title: "Context API — Global State", type: "reading", duration: "18 min" },
      { id: "4-12", title: "Final Project — Weather App in React", type: "video", duration: "60 min" },
    ],
  },
  {
    id: 5, emoji: "💰", title: "Financial Literacy for Everyone",
    description: "Understand banking, savings, investment, insurance and government schemes in simple everyday language.",
    category: "Life Skills", duration: "3 weeks", rating: 4.6, students: "25.7k",
    level: "Beginner", tags: ["Finance", "Banking", "Investment"],
    color: "from-yellow-900/40 to-orange-900/30", accent: "#f59e0b",
    lessons: [
      { id: "5-1", title: "Understanding Money & Banking", type: "video", duration: "12 min" },
      { id: "5-2", title: "Savings Accounts & FDs", type: "reading", duration: "10 min" },
      { id: "5-3", title: "UPI, NEFT, RTGS — Digital Payments", type: "video", duration: "14 min" },
      { id: "5-4", title: "Budgeting & Expense Tracking", type: "video", duration: "16 min" },
      { id: "5-5", title: "Introduction to Mutual Funds & SIP", type: "reading", duration: "18 min" },
      { id: "5-6", title: "Insurance — Life & Health", type: "video", duration: "15 min" },
      { id: "5-7", title: "Government Schemes (PM Jan Dhan, Mudra Loan)", type: "reading", duration: "12 min" },
      { id: "5-8", title: "Tax Basics — ITR & PAN", type: "video", duration: "18 min" },
      { id: "5-9", title: "Avoiding Financial Frauds", type: "video", duration: "12 min" },
      { id: "5-10", title: "Financial Planning Quiz", type: "quiz", duration: "12 min" },
      { id: "5-11", title: "Creating Your Personal Budget Plan", type: "video", duration: "25 min" },
      { id: "5-12", title: "Final Certification Quiz", type: "quiz", duration: "15 min" },
    ],
  },
  {
    id: 6, emoji: "🗣️", title: "English Communication Skills",
    description: "Improve your spoken and written English for better job opportunities and everyday confidence.",
    category: "Language", duration: "5 weeks", rating: 4.7, students: "41.3k",
    level: "Beginner", tags: ["English", "Communication", "Speaking"],
    color: "from-rose-900/40 to-pink-900/30", accent: "#f43f5e",
    lessons: [
      { id: "6-1", title: "Why English Matters — Setting Goals", type: "video", duration: "8 min" },
      { id: "6-2", title: "Basic Grammar — Parts of Speech", type: "reading", duration: "15 min" },
      { id: "6-3", title: "Tenses — Present, Past, Future", type: "video", duration: "20 min" },
      { id: "6-4", title: "Speaking Clearly — Pronunciation Tips", type: "video", duration: "18 min" },
      { id: "6-5", title: "Vocabulary Building — Daily Words", type: "reading", duration: "10 min" },
      { id: "6-6", title: "Email & Professional Writing", type: "video", duration: "20 min" },
      { id: "6-7", title: "Job Interview English", type: "video", duration: "25 min" },
      { id: "6-8", title: "Listening Comprehension Practice", type: "video", duration: "15 min" },
      { id: "6-9", title: "Group Discussion & Public Speaking", type: "reading", duration: "12 min" },
      { id: "6-10", title: "Grammar Quiz", type: "quiz", duration: "10 min" },
      { id: "6-11", title: "Common Mistakes to Avoid", type: "reading", duration: "10 min" },
      { id: "6-12", title: "Reading Comprehension Practice", type: "video", duration: "18 min" },
      { id: "6-13", title: "Spoken English Practice Scenarios", type: "video", duration: "30 min" },
      { id: "6-14", title: "Writing a Resume in English", type: "reading", duration: "15 min" },
      { id: "6-15", title: "Final Assessment", type: "quiz", duration: "20 min" },
    ],
  },
  {
    id: 7, emoji: "📊", title: "Data Science & Analytics",
    description: "Learn to analyze data, create visualizations, and derive insights using Python and Excel.",
    category: "Technology", duration: "10 weeks", rating: 4.8, students: "7.6k",
    level: "Intermediate", tags: ["Data", "Python", "Analytics"],
    color: "from-violet-900/40 to-purple-900/30", accent: "#7c3aed",
    lessons: [
      { id: "7-1", title: "What is Data Science?", type: "video", duration: "10 min" },
      { id: "7-2", title: "Excel for Data Analysis", type: "video", duration: "25 min" },
      { id: "7-3", title: "Python for Data — NumPy Basics", type: "reading", duration: "20 min" },
      { id: "7-4", title: "Pandas for Data Manipulation", type: "video", duration: "30 min" },
      { id: "7-5", title: "Data Cleaning & Preprocessing", type: "video", duration: "25 min" },
      { id: "7-6", title: "Data Visualization with Matplotlib", type: "video", duration: "22 min" },
      { id: "7-7", title: "Statistics for Data Science", type: "reading", duration: "20 min" },
      { id: "7-8", title: "Intro to Machine Learning", type: "video", duration: "30 min" },
      { id: "7-9", title: "Linear Regression", type: "video", duration: "25 min" },
      { id: "7-10", title: "Classification Algorithms", type: "reading", duration: "20 min" },
    ],
  },
  {
    id: 8, emoji: "🚀", title: "Entrepreneurship & Business Basics",
    description: "Learn how to ideate, plan, and launch your own small business or startup from scratch.",
    category: "Business", duration: "4 weeks", rating: 4.5, students: "14.9k",
    level: "Beginner", tags: ["Business", "Startup", "Finance"],
    color: "from-orange-900/40 to-red-900/30", accent: "#f97316",
    lessons: [
      { id: "8-1", title: "The Entrepreneur Mindset", type: "video", duration: "12 min" },
      { id: "8-2", title: "Finding a Problem Worth Solving", type: "reading", duration: "15 min" },
      { id: "8-3", title: "Market Research 101", type: "video", duration: "18 min" },
      { id: "8-4", title: "Business Model Canvas", type: "video", duration: "20 min" },
      { id: "8-5", title: "Building an MVP on a Budget", type: "reading", duration: "15 min" },
      { id: "8-6", title: "Marketing & Getting First Customers", type: "video", duration: "22 min" },
      { id: "8-7", title: "Startup India & Government Schemes", type: "reading", duration: "12 min" },
      { id: "8-8", title: "Funding — Angel, VC, and Bootstrapping", type: "video", duration: "20 min" },
      { id: "8-9", title: "Building a Small Team", type: "video", duration: "15 min" },
      { id: "8-10", title: "Business Plan Presentation Quiz", type: "quiz", duration: "15 min" },
    ],
  },
];

export { ALL_COURSES };

// ── Helpers ───────────────────────────────────────────────────────────────────
const LEVEL_COLOR: Record<string, string> = {
  Beginner:     "text-green-400 bg-green-500/10 border-green-500/20",
  Intermediate: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
  Advanced:     "text-red-400 bg-red-500/10 border-red-500/20",
};
const LESSON_ICONS: Record<LessonType, any> = {
  video:   PlayCircle,
  reading: FileText,
  quiz:    Zap,
};
const LESSON_COLORS: Record<LessonType, string> = {
  video:   "text-blue-400",
  reading: "text-purple-400",
  quiz:    "text-yellow-400",
};

// ── Lesson Viewer Modal ───────────────────────────────────────────────────────
function CourseViewer({
  course,
  onClose,
  onLessonComplete,
}: {
  course: Course;
  onClose: () => void;
  onLessonComplete: () => void;
}) {
  // Re-read from store on each render
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [, forceUpdate] = useState(0);
  
  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const refresh = () => { forceUpdate((n) => n + 1); onLessonComplete(); };

  // Reset quiz state when switching lessons
  useEffect(() => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [activeLesson]);

  const lessonIds = course.lessons.map((l) => l.id);
  const pct = courseProgress(lessonIds);
  const doneCount = lessonIds.filter(isLessonDone).length;
  const nextLesson = course.lessons.find((l) => !isLessonDone(l.id));

  // ── Lesson Content Pane ──────────────────────────────────────────────────
  if (activeLesson) {
    const done = isLessonDone(activeLesson.id);
    const Icon = LESSON_ICONS[activeLesson.type];

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.85)" }}>
        <div className="w-full max-w-2xl rounded-2xl border flex flex-col max-h-[90vh] overflow-hidden"
          style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 16%)" }}>
          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b" style={{ borderColor: "hsl(222 47% 14%)" }}>
            <button onClick={() => setActiveLesson(null)} className="text-slate-400 hover:text-white transition-colors shrink-0">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider truncate">{course.title}</p>
              <p className="text-sm font-bold text-white truncate">{activeLesson.title}</p>
            </div>
            <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border shrink-0 ${LESSON_COLORS[activeLesson.type]}`}
              style={{ borderColor: "currentColor", opacity: 0.7 }}>
              {activeLesson.type.toUpperCase()} · {activeLesson.duration}
            </span>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {/* Video / Graphic Area */}
            <div className="rounded-xl border flex flex-col items-center justify-center overflow-hidden w-full aspect-video relative"
              style={{ background: "hsl(222 47% 7%)", borderColor: "hsl(222 47% 14%)" }}>
              
              {activeLesson.type === "video" && activeLesson.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${activeLesson.youtubeId}?autoplay=0&rel=0`}
                  title={activeLesson.title}
                  className="w-full h-full absolute inset-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="text-center px-8 z-10 py-10">
                  <Icon className={`w-14 h-14 mx-auto mb-3 ${LESSON_COLORS[activeLesson.type]}`} style={{ opacity: 0.5 }} />
                  <p className="text-white font-semibold">{activeLesson.title}</p>
                  <p className="text-slate-500 text-sm mt-1">
                    {activeLesson.type === "video" ? "Video lesson" : activeLesson.type === "reading" ? "Reading material" : "Interactive quiz"}
                    {" · "}{activeLesson.duration}
                  </p>
                </div>
              )}
            </div>

            {/* Simulated lesson body */}
            <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
              <p>
                In this lesson, you will learn about <strong className="text-white">{activeLesson.title}</strong>.
                This is part of the <strong className="text-blue-300">{course.title}</strong> curriculum.
              </p>
              
              {activeLesson.type === "reading" && (
                <div className="rounded-xl p-4 border border-blue-500/20" style={{ background: "rgba(59,130,246,0.05)" }}>
                  <p className="text-blue-300 text-xs font-semibold mb-1.5">📖 Key Points</p>
                  <ul className="space-y-1 text-xs text-slate-400">
                    <li>• Understand the core concept and why it matters</li>
                    <li>• Learn how to apply this in real-world scenarios</li>
                    <li>• Practice exercises are included at the end</li>
                    <li>• Take notes as you read — you'll need them for the quiz</li>
                  </ul>
                </div>
              )}

              {activeLesson.type === "quiz" && (() => {
                const quizQuestions = [
                  { q: `What is the main purpose covered in "${activeLesson.title}"?`, opts: ["To test knowledge", "To apply concepts", "Both of the above", "None of the above"], ans: 2 },
                  { q: "What's the best way to retain new information?", opts: ["Cramming before exams", "Daily practice in small sessions", "Reading once thoroughly", "Watching videos without notes"], ans: 1 },
                ];
                
                const score = Object.keys(quizAnswers).reduce((acc, key) => {
                  const qIdx = parseInt(key);
                  return acc + (quizAnswers[qIdx] === quizQuestions[qIdx].ans ? 1 : 0);
                }, 0);

                const isAllAnswered = Object.keys(quizAnswers).length === quizQuestions.length;
                const passed = score === quizQuestions.length;

                return (
                  <div className="space-y-4">
                    {quizQuestions.map((item, qi) => (
                      <div key={qi} className="rounded-xl border p-4" style={{ background: "hsl(222 47% 11%)", borderColor: "hsl(222 47% 17%)" }}>
                        <p className="text-sm font-semibold text-white mb-3">Q{qi + 1}. {item.q}</p>
                        <div className="space-y-2">
                          {item.opts.map((opt, oi) => {
                            const isSelected = quizAnswers[qi] === oi;
                            const isCorrect = oi === item.ans;
                            
                            let boxStyles = "border-slate-700 text-slate-400 bg-transparent";
                            
                            if (quizSubmitted) {
                              if (isCorrect) boxStyles = "border-green-500 bg-green-500/10 text-green-400";
                              else if (isSelected && !isCorrect) boxStyles = "border-red-500 bg-red-500/10 text-red-400";
                            } else if (isSelected) {
                              boxStyles = "border-blue-500 bg-blue-500/10 text-blue-300";
                            }

                            return (
                              <button
                                key={oi}
                                disabled={quizSubmitted}
                                onClick={() => setQuizAnswers(prev => ({ ...prev, [qi]: oi }))}
                                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs border transition-colors ${boxStyles}`}
                              >
                                {String.fromCharCode(65 + oi)}. {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                    
                    {!quizSubmitted ? (
                      <button 
                        onClick={() => setQuizSubmitted(true)}
                        disabled={!isAllAnswered}
                        className="w-full py-2.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Submit Answers
                      </button>
                    ) : (
                      <div className={`p-4 rounded-xl border ${passed ? 'border-green-500/30 bg-green-500/10 text-green-400' : 'border-red-500/30 bg-red-500/10 text-red-400'}`}>
                        <p className="font-bold text-center">
                          You scored {score}/{quizQuestions.length}!
                        </p>
                        {!passed && <p className="text-xs text-center mt-1">You must score 100% to complete this quiz. Please close and try again.</p>}
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Footer */}
          <div className="px-5 py-4 border-t flex gap-3" style={{ borderColor: "hsl(222 47% 14%)" }}>
            <button onClick={() => setActiveLesson(null)}
              className="flex-1 py-2.5 rounded-xl text-sm font-medium border text-slate-400 hover:text-white transition-all"
              style={{ background: "hsl(222 47% 12%)", borderColor: "hsl(222 47% 18%)" }}>
              Back to Course
            </button>
            {done ? (
              <div className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-green-600/20 text-green-400 border border-green-500/30 flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Already Completed
              </div>
            ) : (
              <button
                disabled={activeLesson.type === 'quiz' && (!quizSubmitted || Object.keys(quizAnswers).reduce((a,k)=>a+(quizAnswers[parseInt(k)]===(k==='0'?2:1)?1:0),0) !== 2)}
                onClick={() => { markLessonDone(activeLesson.id); refresh(); setActiveLesson(null); }}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-green-600 hover:bg-green-500 text-white transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                <CheckCircle2 className="w-4 h-4" /> Mark as Complete
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── Course Overview Pane ─────────────────────────────────────────────────
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.85)" }}>
      <div className="w-full max-w-2xl rounded-2xl border flex flex-col max-h-[90vh] overflow-hidden"
        style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 16%)" }}>

        {/* Header */}
        <div className={`px-5 py-5 bg-gradient-to-r ${course.color} border-b`} style={{ borderColor: "hsl(222 47% 14%)" }}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="text-4xl">{course.emoji}</span>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">{course.category} · {course.level}</p>
                <h3 className="text-lg font-bold text-white leading-snug">{course.title}</h3>
                <p className="text-slate-400 text-xs mt-1 max-w-sm">{course.description}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors shrink-0 mt-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress bar */}
          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 h-2 rounded-full overflow-hidden bg-black/30">
              <div className="h-full rounded-full transition-all duration-700"
                style={{ width: `${pct}%`, background: course.accent, boxShadow: `0 0 8px ${course.accent}60` }} />
            </div>
            <span className="text-sm font-bold text-white shrink-0">{pct}%</span>
            <span className="text-xs text-slate-400 shrink-0">{doneCount}/{course.lessons.length}</span>
          </div>
        </div>

        {/* Next up banner */}
        {nextLesson && (
          <div className="px-5 py-3 border-b flex items-center justify-between"
            style={{ background: "hsl(222 47% 11%)", borderColor: "hsl(222 47% 14%)" }}>
            <div className="flex items-center gap-2 text-xs text-slate-400 min-w-0">
              <Play className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span className="shrink-0">Up next:</span>
              <span className="text-slate-200 font-medium truncate">{nextLesson.title}</span>
            </div>
            <button onClick={() => setActiveLesson(nextLesson)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all shrink-0 ml-3">
              Start
            </button>
          </div>
        )}

        {/* Lessons list */}
        <div className="flex-1 overflow-y-auto p-3">
          <div className="space-y-1">
            {course.lessons.map((lesson, i) => {
              const done = isLessonDone(lesson.id);
              const Icon = LESSON_ICONS[lesson.type];
              return (
                <button key={lesson.id} onClick={() => setActiveLesson(lesson)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:border-blue-500/25 transition-all group text-left border"
                  style={{ background: "hsl(222 47% 11%)", borderColor: "hsl(222 47% 16%)" }}>
                  <div className="w-6 h-6 flex items-center justify-center shrink-0">
                    {done
                      ? <CheckCircle2 className="w-5 h-5 text-green-400" />
                      : <Circle className="w-4 h-4 text-slate-700 group-hover:text-slate-500 transition-colors" />
                    }
                  </div>
                  <Icon className={`w-4 h-4 shrink-0 ${LESSON_COLORS[lesson.type]}`} />
                  <span className={`flex-1 text-sm font-medium transition-colors ${done ? "text-slate-500 line-through" : "text-slate-300 group-hover:text-white"}`}>
                    {lesson.title}
                  </span>
                  <span className="text-[10px] text-slate-600 shrink-0">{lesson.duration}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-700 group-hover:text-slate-400 shrink-0 transition-colors" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main Courses Page ─────────────────────────────────────────────────────────
export default function Courses() {
  const [search, setSearch]     = useState("");
  const [category, setCategory] = useState("All");
  const [tab, setTab]           = useState<"all" | "enrolled">("all");
  const [openCourse, setOpenCourse] = useState<Course | null>(null);

  // Pull from shared store, re-read on every render trigger
  const [tick, setTick] = useState(0);
  const refresh = () => setTick((n) => n + 1);

  const enrolled      = getEnrolled();                      // number[]
  const enrolledCount = enrolled.length;

  const categories = ["All", "Technology", "Life Skills", "Language", "Business"];

  const filtered = ALL_COURSES.filter((c) => {
    if (tab === "enrolled" && !enrolled.includes(c.id)) return false;
    if (category !== "All" && c.category !== category) return false;
    if (search && !c.title.toLowerCase().includes(search.toLowerCase()) &&
        !c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))) return false;
    return true;
  });

  return (
    <>
      {openCourse && (
        <CourseViewer
          course={openCourse}
          onClose={() => { setOpenCourse(null); refresh(); }}
          onLessonComplete={refresh}
        />
      )}

      <div className="p-5 space-y-5 max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Course Library 📚</h2>
            <p className="text-slate-400 text-sm mt-0.5">
              {ALL_COURSES.length} courses · All free · Progress saves automatically
            </p>
          </div>
          <div className="flex gap-2">
            {(["all", "enrolled"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${t === tab ? "bg-blue-600 text-white shadow-sm" : "border text-slate-400 hover:text-white hover:border-slate-600"}`}
                style={t !== tab ? { background: "hsl(222 47% 10%)", borderColor: "hsl(222 47% 16%)" } : {}}>
                {t === "all" ? "All Courses" : `My Courses (${enrolledCount})`}
              </button>
            ))}
          </div>
        </div>

        {/* Search + Category filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2 flex-1 rounded-xl border px-3.5 py-2.5"
            style={{ background: "hsl(222 47% 10%)", borderColor: "hsl(222 47% 16%)" }}>
            <Search className="w-4 h-4 text-slate-500 shrink-0" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses or topics..."
              className="flex-1 bg-transparent text-sm text-white placeholder-slate-600 focus:outline-none" />
            {search && (
              <button onClick={() => setSearch("")}>
                <X className="w-4 h-4 text-slate-500 hover:text-white transition-colors" />
              </button>
            )}
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap border transition-all ${category === cat ? "bg-blue-600/20 border-blue-500/50 text-blue-300" : "text-slate-400 hover:text-slate-200 hover:border-slate-600"}`}
                style={category !== cat ? { background: "hsl(222 47% 10%)", borderColor: "hsl(222 47% 16%)" } : {}}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <BookOpen className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-medium">No courses match your filters</p>
            <button onClick={() => { setSearch(""); setCategory("All"); }}
              className="text-blue-400 text-sm mt-2 hover:underline">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((course) => {
              const isEnr   = enrolled.includes(course.id);
              const lessonIds = course.lessons.map((l) => l.id);
              const pct     = isEnr ? courseProgress(lessonIds) : 0;
              const done    = isEnr ? lessonIds.filter(isLessonDone).length : 0;

              return (
                <div key={course.id}
                  className="rounded-2xl border flex flex-col overflow-hidden hover:border-blue-500/30 transition-all duration-200 group"
                  style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>

                  {/* Gradient header */}
                  <div className={`bg-gradient-to-r ${course.color} px-5 pt-5 pb-4 border-b`}
                    style={{ borderColor: "hsl(222 47% 14%)" }}>
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-3xl">{course.emoji}</span>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${LEVEL_COLOR[course.level]}`}>
                        {course.level}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-white leading-snug group-hover:text-blue-200 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed line-clamp-2">{course.description}</p>
                  </div>

                  <div className="p-4 flex-1 flex flex-col gap-3">
                    {/* Meta */}
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 flex-wrap">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{course.duration}</span>
                      <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" />{course.lessons.length} lessons</span>
                      <span className="flex items-center gap-1 text-yellow-400"><Star className="w-3.5 h-3.5 fill-yellow-400" />{course.rating}</span>
                      <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{course.students}</span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {course.tags.map((t) => (
                        <span key={t} className="text-[10px] px-2 py-0.5 rounded-full text-slate-500 border"
                          style={{ background: "hsl(222 47% 12%)", borderColor: "hsl(222 47% 18%)" }}>
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Progress — only shown when enrolled AND progress > 0 */}
                    {isEnr && pct > 0 && (
                      <div>
                        <div className="flex justify-between text-[10px] mb-1">
                          <span className="text-slate-500">{done} of {course.lessons.length} lessons done</span>
                          <span className="font-bold" style={{ color: pct === 100 ? "#10b981" : course.accent }}>
                            {pct}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "hsl(222 47% 15%)" }}>
                          <div className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${pct}%`, background: pct === 100 ? "#10b981" : course.accent }} />
                        </div>
                      </div>
                    )}

                    {/* Enrolled badge with 0 progress */}
                    {isEnr && pct === 0 && (
                      <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                        <Circle className="w-3 h-3" /> Enrolled · Start your first lesson
                      </p>
                    )}

                    {/* CTA */}
                    <div className="mt-auto">
                      {isEnr ? (
                        <button
                          onClick={() => setOpenCourse(course)}
                          className="w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all"
                          style={{
                            background: pct === 100 ? "rgba(16,185,129,0.15)" : course.accent,
                            border: `1px solid ${pct === 100 ? "rgba(16,185,129,0.3)" : course.accent + "80"}`,
                            color: pct === 100 ? "#10b981" : "white",
                          }}
                        >
                          {pct === 100
                            ? <><CheckCircle2 className="w-3.5 h-3.5" /> Review Course</>
                            : pct > 0
                            ? <><Play className="w-3.5 h-3.5" /> Continue Learning</>
                            : <><Play className="w-3.5 h-3.5" /> Start First Lesson</>
                          }
                          <ChevronRight className="w-3.5 h-3.5 ml-auto" />
                        </button>
                      ) : (
                        <button
                          onClick={() => { storageEnroll(course.id); refresh(); setOpenCourse(course); }}
                          className="w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border text-slate-300 hover:text-white transition-all"
                          style={{ background: "hsl(222 47% 12%)", borderColor: "hsl(222 47% 18%)" }}
                        >
                          <Lock className="w-3.5 h-3.5" /> Enroll Free &amp; Start
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
