import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronRight,
  ChevronLeft,
  Loader2,
  Sparkles,
  BookOpen,
  Target,
  Clock,
  Globe,
  Check,
  GraduationCap,
} from "lucide-react";

const BG_STYLE = { background: "hsl(222 47% 6%)" };
const CARD_STYLE = { background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" };

type OptionProps = {
  label: string;
  selected: boolean;
  onClick: () => void;
  emoji?: string;
  description?: string;
};

function Option({ label, selected, onClick, emoji, description }: OptionProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex items-start gap-3 group ${
        selected
          ? "border-blue-500/60 bg-blue-500/10 text-white shadow-sm"
          : "border-slate-700/50 text-slate-400 hover:border-slate-600 hover:text-slate-200"
      }`}
      style={selected ? {} : { background: "hsl(222 47% 11%)" }}
    >
      <span className="text-lg leading-none mt-0.5">{emoji}</span>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium leading-snug ${selected ? "text-white" : ""}`}>{label}</p>
        {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
      </div>
      {selected && <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />}
    </button>
  );
}

const steps = [
  { id: 1, title: "About You", icon: "👋", description: "Tell us who you are" },
  { id: 2, title: "Your Goals", icon: "🎯", description: "What you want to achieve" },
  { id: 3, title: "Learning Style", icon: "📚", description: "How you prefer to learn" },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    age: "",
    education: "",
    goals: "",
    preferredLanguage: "English",
    availableTime: "",
    learningStyle: "",
    currentSkills: "None",
  });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const canNext = () => {
    if (step === 1) return form.name.trim().length >= 2 && form.age && form.education;
    if (step === 2) return form.goals && form.preferredLanguage;
    if (step === 3) return form.availableTime && form.learningStyle;
    return false;
  };

  const submit = async () => {
    setLoading(true);
    setError("");
    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const res = await fetch(`${API_URL}/api/onboarding`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Server error");
      const roadmap = await res.json();
      sessionStorage.setItem("roadmap", JSON.stringify(roadmap));
      sessionStorage.setItem("userName", form.name);
      navigate("/dashboard");
    } catch {
      // Still navigate — server might return mock data even on 200
      sessionStorage.setItem("userName", form.name || "Student");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row" style={BG_STYLE}>
      {/* Left panel */}
      <div
        className="hidden md:flex flex-col justify-between w-80 shrink-0 p-8"
        style={{ background: "hsl(222 47% 8%)", borderRight: "1px solid hsl(222 47% 13%)" }}
      >
        <div>
          <div className="flex items-center gap-2.5 mb-12">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-base font-bold text-white">PathSaathi AI</p>
              <p className="text-xs text-blue-400">Your Learning Companion</p>
            </div>
          </div>

          <div className="space-y-6">
            {steps.map((s) => (
              <div key={s.id} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${
                      step > s.id
                        ? "bg-green-500/20 border-green-500 text-green-400"
                        : step === s.id
                        ? "bg-blue-500/20 border-blue-500 text-blue-300"
                        : "bg-transparent border-slate-700 text-slate-600"
                    }`}
                  >
                    {step > s.id ? <Check className="w-4 h-4" /> : s.icon}
                  </div>
                  {s.id < 3 && (
                    <div
                      className={`w-0.5 h-8 mt-1 rounded-full transition-all ${step > s.id ? "bg-green-500/40" : "bg-slate-700"}`}
                    />
                  )}
                </div>
                <div className="pt-1">
                  <p className={`text-sm font-semibold ${step === s.id ? "text-white" : step > s.id ? "text-green-400" : "text-slate-500"}`}>
                    {s.title}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl p-4 border border-blue-500/20" style={{ background: "rgba(59,130,246,0.06)" }}>
          <p className="text-xs text-blue-300 font-medium mb-1">🎓 Built for India's learners</p>
          <p className="text-xs text-slate-500 leading-relaxed">
            Free AI-powered learning paths for school dropouts, first-gen college students, and working professionals.
          </p>
        </div>
      </div>

      {/* Right panel - Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-lg">
          {/* Mobile header */}
          <div className="flex items-center gap-2 mb-8 md:hidden">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <p className="text-lg font-bold text-white">PathSaathi AI</p>
          </div>

          {/* Progress bar (mobile) */}
          <div className="md:hidden mb-6">
            <div className="flex justify-between text-xs text-slate-500 mb-2">
              <span>Step {step} of 3</span>
              <span>{Math.round((step / 3) * 100)}% complete</span>
            </div>
            <div className="h-1 rounded-full" style={{ background: "hsl(222 47% 14%)" }}>
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          {/* Card */}
          <div className="rounded-2xl border p-6 shadow-xl" style={CARD_STYLE}>
            {/* Step 1 */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold text-white">Tell us about yourself</h2>
                  <p className="text-slate-400 text-sm mt-1">Help us personalize your learning journey</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Your Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Priya Sharma"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 border transition-all focus:outline-none focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20"
                    style={{ background: "hsl(222 47% 12%)", borderColor: "hsl(222 47% 16%)" }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Age Group *</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[{ l: "Under 15", e: "🧒" }, { l: "15–18", e: "🎒" }, { l: "19–25", e: "🎓" }, { l: "25+", e: "💼" }].map((a) => (
                      <Option key={a.l} label={a.l} emoji={a.e} selected={form.age === a.l} onClick={() => set("age", a.l)} />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Education Level *</label>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { l: "School (up to 10th)", e: "🏫", d: "Currently studying or completed 10th" },
                      { l: "High School (11–12th)", e: "📖", d: "Senior secondary or completed 12th" },
                      { l: "School Dropout", e: "🌱", d: "Left school early, ready to restart" },
                      { l: "College / Graduate", e: "🎓", d: "Currently in college or graduated" },
                      { l: "Working Professional", e: "💼", d: "Employed, upskilling my career" },
                      { l: "Returning Learner", e: "🔄", d: "Returning after a gap (homemaker, etc.)" },
                    ].map((e) => (
                      <Option key={e.l} label={e.l} emoji={e.e} description={e.d} selected={form.education === e.l} onClick={() => set("education", e.l)} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold text-white">What are your goals?</h2>
                  <p className="text-slate-400 text-sm mt-1">We'll build a roadmap tailored to your dreams</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5" /> Primary Goal *
                  </label>
                  <div className="space-y-2">
                    {[
                      { l: "Get a job in tech / software", e: "💻", d: "Web dev, app dev, data science, AI/ML" },
                      { l: "Start my own business", e: "🚀", d: "Entrepreneurship and self-employment" },
                      { l: "Pass competitive exams", e: "📝", d: "UPSC, SSC, NEET, JEE, banking exams" },
                      { l: "Learn a vocational skill", e: "🔧", d: "Electrician, plumbing, tailoring, etc." },
                      { l: "Upgrade my existing career", e: "📈", d: "Get promoted or switch industries" },
                      { l: "Explore and learn freely", e: "🌟", d: "No specific goal, just curious" },
                    ].map((g) => (
                      <Option key={g.l} label={g.l} emoji={g.e} description={g.d} selected={form.goals === g.l} onClick={() => set("goals", g.l)} />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5" /> Preferred Language *
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {["English", "Hindi", "Hinglish", "Tamil", "Telugu", "Bengali"].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => set("preferredLanguage", lang)}
                        className={`py-2.5 rounded-xl text-sm font-medium border transition-all ${
                          form.preferredLanguage === lang
                            ? "border-blue-500/60 bg-blue-500/10 text-blue-300"
                            : "border-slate-700/50 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                        }`}
                        style={form.preferredLanguage !== lang ? { background: "hsl(222 47% 11%)" } : {}}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold text-white">How do you learn best?</h2>
                  <p className="text-slate-400 text-sm mt-1">This helps us pick the perfect format and pace</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Daily Study Time *
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { l: "30 mins/day", e: "⚡", d: "Quick sessions, busy schedule" },
                      { l: "1 hour/day", e: "🕐", d: "Balanced daily learning" },
                      { l: "2 hours/day", e: "💪", d: "Dedicated learner" },
                      { l: "3+ hours/day", e: "🔥", d: "Full intensity, fast progress" },
                    ].map((t) => (
                      <Option key={t.l} label={t.l} emoji={t.e} description={t.d} selected={form.availableTime === t.l} onClick={() => set("availableTime", t.l)} />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> Learning Style *
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { l: "Videos & Visual", e: "🎥", d: "Watch and learn" },
                      { l: "Reading & Text", e: "📄", d: "Read articles and docs" },
                      { l: "Hands-on Projects", e: "🛠️", d: "Build things to learn" },
                      { l: "Quizzes & Games", e: "🧠", d: "Interactive exercises" },
                    ].map((s) => (
                      <Option key={s.l} label={s.l} emoji={s.e} description={s.d} selected={form.learningStyle === s.l} onClick={() => set("learningStyle", s.l)} />
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <div className="rounded-xl p-4 border border-blue-500/20 space-y-2" style={{ background: "rgba(59,130,246,0.05)" }}>
                  <p className="text-xs font-semibold text-blue-300 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5" /> Your Profile Summary
                  </p>
                  <div className="grid grid-cols-2 gap-1.5 text-xs text-slate-400">
                    <span>📛 {form.name}</span>
                    <span>🎂 {form.age}</span>
                    <span>🎓 {form.education || "—"}</span>
                    <span>🌐 {form.preferredLanguage}</span>
                    <span className="col-span-2">🎯 {form.goals || "—"}</span>
                  </div>
                </div>
              </div>
            )}

            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}

            {/* Navigation buttons */}
            <div className="flex justify-between items-center mt-6 pt-5 border-t" style={{ borderColor: "hsl(222 47% 14%)" }}>
              {step > 1 ? (
                <button
                  onClick={() => setStep((s) => s - 1)}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-sm font-medium"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  onClick={() => setStep((s) => s + 1)}
                  disabled={!canNext()}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg"
                >
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={submit}
                  disabled={!canNext() || loading}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg"
                >
                  {loading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Generating your path...</>
                  ) : (
                    <><Sparkles className="w-4 h-4" /> Create My Learning Path</>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
