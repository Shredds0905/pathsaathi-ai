import { useState } from "react";
import { Zap, BookOpen, Clock, CheckCircle2, ChevronRight, ArrowLeft } from "lucide-react";
import { ALL_COURSES } from "./Courses";
import { isLessonDone, markLessonDone } from "../lib/store";

// Map Quiz IDs to custom interactive questions
const QUIZ_QUESTIONS: Record<string, { q: string; opts: string[]; ans: number }[]> = {
  "1-7": [
    { q: "What does HTML stand for?", opts: ["HyperText Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "HyperTech Metal Language"], ans: 0 },
    { q: "Which HTML tag is used to define an internal style sheet?", opts: ["<css>", "<script>", "<style>", "<div class='style'>"], ans: 2 },
    { q: "Which CSS property is used to change the background color?", opts: ["color", "background-color", "bgcolor", "bg-color"], ans: 1 },
    { q: "What does CSS stand for?", opts: ["Creative Style Sheets", "Computer Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"], ans: 2 },
  ],
  "1-19": [
    { q: "Which element is used to insert a line break?", opts: ["<break>", "<lb>", "<br>", "<hr>"], ans: 2 },
    { q: "How do you make text bold in HTML?", opts: ["<bold>", "<strong>", "<p bold>", "<b>"], ans: 1 },
    { q: "Which CSS property controls the text size?", opts: ["font-style", "text-size", "font-size", "text-style"], ans: 2 },
    { q: "How do you create a function in JavaScript?", opts: ["function myFunction()", "function:myFunction()", "function = myFunction()", "new function myFunction()"], ans: 0 },
  ],
  "2-10": [
    { q: "What is the correct extension for Python files?", opts: [".pyt", ".py", ".pyw", ".python"], ans: 1 },
    { q: "How do you start a comment in Python?", opts: ["//", "/*", "#", "<!--"], ans: 2 },
    { q: "Which data type is used to store multiple items in a single variable?", opts: ["int", "float", "list", "string"], ans: 2 },
    { q: "How do you create a variable in Python?", opts: ["x = 5", "var x = 5", "int x = 5", "let x = 5"], ans: 0 },
  ],
  "2-15": [
    { q: "What is the correct syntax to output Hello World in Python?", opts: ["echo('Hello World')", "print('Hello World')", "p('Hello World')", "Console.WriteLine('Hello World')"], ans: 1 },
    { q: "How do you write a loop in Python?", opts: ["for x in y:", "foreach x in y:", "for x = 1 to 10:", "loop x in y:"], ans: 0 },
    { q: "What is the output of len('Python')?", opts: ["5", "6", "7", "Error"], ans: 1 },
  ],
  "3-10": [
    { q: "What is a strong password?", opts: ["Your birthday", "abc12345", "A mix of uppercase, lowercase, numbers & symbols", "Your first name"], ans: 2 },
    { q: "What should you do if you receive a suspicious SMS asking for bank OTP?", opts: ["Send the OTP immediately", "Delete the message and block the sender", "Reply with random numbers", "Call the number and give details"], ans: 1 },
    { q: "Which platform is used for digital government locker in India?", opts: ["Google Drive", "DigiLocker", "DropBox", "MyLocker"], ans: 1 },
  ],
  "5-10": [
    { q: "What is a Fixed Deposit (FD)?", opts: ["A high-risk stock market investment", "A safe investment that yields fixed interest over time", "A type of loan you take from bank", "A zero-interest savings account"], ans: 1 },
    { q: "What is UPI?", opts: ["Unified Payments Interface", "Union Pay International", "Uniform Payment Integration", "United Payment Infrastructure"], ans: 0 },
    { q: "What is Mutual Fund SIP?", opts: ["Single Investment Plan", "Systematic Investment Plan", "Stock Investment Plan", "Secure Investment Plan"], ans: 1 },
  ],
  "5-12": [
    { q: "What is the maximum amount covered by deposit insurance in India?", opts: ["₹1 Lakh", "₹5 Lakhs", "₹10 Lakhs", "No Limit"], ans: 1 },
    { q: "Which document is mandatory to file income tax returns in India?", opts: ["Ration Card", "PAN Card", "Driving License", "Electricity Bill"], ans: 1 },
  ],
  "6-10": [
    { q: "Identify the noun in: 'The teacher explained the lesson.'", opts: ["teacher", "explained", "the", "slowly"], ans: 0 },
    { q: "Which sentence is in simple past tense?", opts: ["I am writing.", "I will write.", "I wrote yesterday.", "I write daily."], ans: 2 },
  ],
  "6-15": [
    { q: "Which word is an antonym of 'Active'?", opts: ["Lazy", "Energetic", "Quick", "Passive"], ans: 3 },
    { q: "Select the correct spelling:", opts: ["Comunication", "Communication", "Communcation", "Communicatoin"], ans: 1 },
  ],
  "8-10": [
    { q: "What does MVP stand for in startups?", opts: ["Most Valuable Player", "Minimum Viable Product", "Maximum Value Pricing", "Marketing Value Plan"], ans: 1 },
    { q: "What is the first step of starting a business?", opts: ["Hiring 10 employees", "Identifying a real customer problem", "Taking a huge bank loan", "Renting a big office"], ans: 1 },
  ],
};

export default function Quizzes() {
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [tick, setTick] = useState(0);

  const refresh = () => setTick(n => n + 1);

  // Extract all quizzes from all courses
  const quizzes: { id: string; title: string; courseTitle: string; duration: string }[] = [];
  ALL_COURSES.forEach(course => {
    course.lessons.forEach(lesson => {
      if (lesson.type === "quiz") {
        quizzes.push({
          id: lesson.id,
          title: lesson.title,
          courseTitle: course.title,
          duration: lesson.duration,
        });
      }
    });
  });

  const activeQuestions = activeQuizId ? (QUIZ_QUESTIONS[activeQuizId] || [
    { q: "Sample question: What is 2 + 2?", opts: ["3", "4", "5", "6"], ans: 1 },
    { q: "Sample question: What is the capital of India?", opts: ["Mumbai", "Kolkata", "New Delhi", "Chennai"], ans: 2 }
  ]) : [];

  const handleSelectOption = (qIdx: number, oIdx: number) => {
    setAnswers(prev => ({ ...prev, [qIdx]: oIdx }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const score = activeQuestions.reduce((acc, q, idx) => acc + (answers[idx] === q.ans ? 1 : 0), 0);
    if (score === activeQuestions.length && activeQuizId) {
      markLessonDone(activeQuizId);
      refresh();
    }
  };

  const handleClose = () => {
    setActiveQuizId(null);
    setAnswers({});
    setSubmitted(false);
  };

  if (activeQuizId) {
    const score = activeQuestions.reduce((acc, q, idx) => acc + (answers[idx] === q.ans ? 1 : 0), 0);
    const passed = score === activeQuestions.length;
    const currentQuiz = quizzes.find(q => q.id === activeQuizId);

    return (
      <div className="p-5 max-w-2xl mx-auto space-y-5">
        <button onClick={handleClose} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-semibold">
          <ArrowLeft className="w-4 h-4" /> Back to Quizzes
        </button>

        <div className="rounded-2xl border p-5" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-[10px] text-blue-400 uppercase font-semibold tracking-wider">{currentQuiz?.courseTitle}</span>
              <h2 className="text-xl font-bold text-white mt-1">{currentQuiz?.title}</h2>
            </div>
            <span className="text-xs text-slate-500 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {currentQuiz?.duration}</span>
          </div>

          <div className="space-y-5 mt-6">
            {activeQuestions.map((q, qIdx) => (
              <div key={qIdx} className="rounded-xl border p-4 bg-slate-950/40" style={{ borderColor: "hsl(222 47% 15%)" }}>
                <p className="text-sm font-semibold text-white mb-3">Q{qIdx + 1}. {q.q}</p>
                <div className="space-y-2">
                  {q.opts.map((opt, oIdx) => {
                    const isSelected = answers[qIdx] === oIdx;
                    const isCorrect = oIdx === q.ans;
                    
                    let boxStyle = "border-slate-800 text-slate-400 hover:border-slate-700 bg-transparent";
                    if (submitted) {
                      if (isCorrect) boxStyle = "border-green-500 bg-green-500/10 text-green-400";
                      else if (isSelected && !isCorrect) boxStyle = "border-red-500 bg-red-500/10 text-red-400";
                    } else if (isSelected) {
                      boxStyle = "border-blue-500 bg-blue-500/10 text-blue-300";
                    }

                    return (
                      <button
                        key={oIdx}
                        disabled={submitted}
                        onClick={() => handleSelectOption(qIdx, oIdx)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs border transition-colors ${boxStyle}`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-800 flex gap-3">
            {!submitted ? (
              <button
                onClick={handleSubmit}
                disabled={Object.keys(answers).length !== activeQuestions.length}
                className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Submit Answers
              </button>
            ) : (
              <div className="w-full space-y-4">
                <div className={`p-4 rounded-xl border text-center font-bold ${passed ? "border-green-500/30 bg-green-500/10 text-green-400" : "border-red-500/30 bg-red-500/10 text-red-400"}`}>
                  {passed ? "🎉 Congratulations! You scored 100% and unlocked your certificate progress!" : `You got ${score}/${activeQuestions.length} correct. Please retake the quiz to pass.`}
                </div>
                <button
                  onClick={handleClose}
                  className="w-full py-2.5 rounded-xl text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-white transition-all"
                >
                  Close &amp; Return
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 space-y-5 max-w-screen-xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Zap className="w-6 h-6 text-yellow-400" /> Quizzes &amp; Assessments
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Complete quizzes across all topics to unlock certificates and showcase your learning.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quizzes.map(q => {
          const completed = isLessonDone(q.id);
          return (
            <div
              key={q.id}
              className="rounded-2xl border p-4 flex justify-between items-center transition-all hover:border-slate-700"
              style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}
            >
              <div className="space-y-1 min-w-0 pr-3">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block truncate">{q.courseTitle}</span>
                <p className="text-sm font-semibold text-white truncate">{q.title}</p>
                <div className="flex items-center gap-3 text-[10px] text-slate-500 mt-1">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {q.duration}</span>
                  {completed && <span className="text-green-400 font-bold flex items-center gap-0.5"><CheckCircle2 className="w-3 h-3" /> Completed</span>}
                </div>
              </div>

              <button
                onClick={() => setActiveQuizId(q.id)}
                className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  completed ? "bg-green-600/10 border border-green-500/20 text-green-400 hover:bg-green-600/20" : "bg-blue-600 hover:bg-blue-500 text-white"
                }`}
              >
                {completed ? "Retake" : "Start"} <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
