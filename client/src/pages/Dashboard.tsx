import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  Flame, Trophy, BookOpen, Clock, Target, ArrowRight,
  Play, CheckCircle2, Circle, Zap, TrendingUp, Award,
  MessageSquare, Calendar, Star, ChevronRight, BarChart3, Plus, X
} from "lucide-react";
import {
  getEnrolled, getCompletedLessons, totalXP, xpLevel, xpInCurrentLevel,
  getStreak, weeklyMinutes, courseProgress, getGoals, saveGoals
} from "../lib/store";
import type { Goal } from "../lib/store";
import { ALL_COURSES } from "./Courses";
import ParentDashboardPage from "./ParentDashboard";
import TeacherDashboardPage from "./TeacherDashboard";

// ── Main Component ─────────────────────────────────────────────────────────────

function StudentDashboard() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("Student");
  const [roadmap, setRoadmap] = useState<any>({
    careerRoadmap: [
      "Learn HTML, CSS, and JavaScript fundamentals",
      "Build 3 small projects to practice your skills",
      "Learn React.js for modern web development",
      "Create a portfolio and publish on GitHub",
      "Apply for entry-level developer roles",
    ],
    recommendedCourses: [
      { title: "Introduction to Web Development", reason: "Best starting point" },
      { title: "Python Programming Basics", reason: "Most in-demand language" },
      { title: "English Communication Skills", reason: "Opens global opportunities" },
    ],
    motivationalNote: "Every expert was once a beginner. Stay consistent! 🌟",
  });
  const [hasPersonal, setHasPersonal] = useState(false);
  const [goals, setGoals] = useState<Goal[]>(getGoals());
  const [newGoal, setNewGoal] = useState("");

  // Read live data from store
  const xp = totalXP();
  const level = xpLevel();
  const xpInLevel = xpInCurrentLevel();
  const streak = getStreak();
  const weekActivity = weeklyMinutes();
  const enrolledIds = getEnrolled();
  const completedIds = getCompletedLessons();

  const totalMinsThisWeek = weekActivity.reduce((acc, curr) => acc + curr.mins, 0);

  // Generate streak calendar based on actual streak
  const streakDays = Array.from({ length: 4 }, (_, wi) => 
    Array.from({ length: 7 }, (_, di) => {
      const totalBoxes = 4 * 7;
      const index = wi * 7 + di;
      const boxesFromEnd = totalBoxes - 1 - index;
      return boxesFromEnd < streak ? 1 : 0;
    })
  );

  // Get dynamic skill progress from actually enrolled courses
  const skillProgress = enrolledIds.length > 0 
    ? enrolledIds.slice(0, 3).map(id => {
        const course = ALL_COURSES.find(c => c.id === id);
        if (!course) return null;
        const lessonIds = course.lessons.map(l => l.id);
        return {
          name: course.title.split(" ")[0] + (course.title.split(" ")[1] ? " " + course.title.split(" ")[1] : ""),
          progress: courseProgress(lessonIds),
          color: course.accent,
        };
      }).filter(Boolean)
    : [
      { name: "Web Dev", progress: 0, color: "#3b82f6" },
      { name: "Python", progress: 0, color: "#8b5cf6" },
      { name: "English", progress: 0, color: "#10b981" },
    ];

  // Find next lesson to resume
  const nextUpCourse = enrolledIds.length > 0 ? ALL_COURSES.find(c => c.id === enrolledIds[0]) : ALL_COURSES[0];
  const nextLesson = nextUpCourse?.lessons.find(l => !completedIds.includes(l.id));

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  useEffect(() => {
    const name = sessionStorage.getItem("userName");
    const stored = sessionStorage.getItem("roadmap");
    if (name) setUserName(name);
    if (stored) {
      try { setRoadmap(JSON.parse(stored)); setHasPersonal(true); } catch {}
    }
  }, []);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    const added = [...goals, { id: Date.now().toString(), label: newGoal.trim(), done: false }];
    setGoals(added);
    saveGoals(added);
    setNewGoal("");
  };

  const toggleGoal = (id: string) => {
    const updated = goals.map(g => g.id === id ? { ...g, done: !g.done } : g);
    setGoals(updated);
    saveGoals(updated);
  };

  const deleteGoal = (id: string) => {
    const updated = goals.filter(g => g.id !== id);
    setGoals(updated);
    saveGoals(updated);
  };

  const doneGoals = goals.filter((g) => g.done).length;

  return (
    <div className="p-5 space-y-5 max-w-screen-xl mx-auto">

      {/* ── Hero Banner ─────────────────────────────────────────────────── */}
      <div
        className="rounded-2xl p-6 relative overflow-hidden border"
        style={{
          background: "linear-gradient(135deg, hsl(235 60% 12%) 0%, hsl(250 60% 10%) 60%, hsl(270 50% 10%) 100%)",
          borderColor: "hsl(235 60% 20%)",
        }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20" style={{ background: "radial-gradient(circle, #6366f1, transparent)" }} />
        <div className="absolute bottom-0 left-1/3 w-48 h-48 rounded-full blur-3xl opacity-15" style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }} />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 bg-indigo-500/15 border border-indigo-500/25 rounded-full px-3 py-1">
                <Zap className="w-3 h-3" /> {greeting}, {userName}!
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
              Ready to level up today? 🚀
            </h2>
            <p className="text-slate-400 text-sm mt-1.5 max-w-md">
              You've completed <span className="text-indigo-300 font-semibold">{completedIds.length} lessons</span> overall. Keep learning to level up!
            </p>
          </div>

          <div
            className="rounded-2xl border p-4 min-w-[200px] shrink-0"
            style={{ background: "rgba(99,102,241,0.1)", borderColor: "rgba(99,102,241,0.25)" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-xs font-bold text-white">Level {level} Learner</span>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{xp.toLocaleString()} XP</div>
            <div className="h-1.5 rounded-full overflow-hidden mb-1" style={{ background: "rgba(255,255,255,0.1)" }}>
              <div
                className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 transition-all duration-1000"
                style={{ width: `${(xpInLevel / 500) * 100}%` }}
              />
            </div>
            <p className="text-[10px] text-indigo-300">{500 - xpInLevel} XP to Level {level + 1}</p>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
          {[
            { icon: Flame, val: streak.toString(), label: "Day Streak", color: "text-orange-400" },
            { icon: BookOpen, val: enrolledIds.length.toString(), label: "Active Courses", color: "text-blue-400" },
            { icon: Clock, val: `${Math.round(totalMinsThisWeek / 60)}h`, label: "This Week", color: "text-purple-400" },
            { icon: Trophy, val: level > 1 ? (level - 1).toString() : "0", label: "Badges", color: "text-yellow-400" },
          ].map(({ icon: Icon, val, label, color }) => (
            <div key={label} className="rounded-xl px-3 py-2.5 text-center" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <Icon className={`w-4 h-4 ${color} mx-auto mb-1`} />
              <p className="text-lg font-bold text-white">{val}</p>
              <p className="text-[10px] text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <div
            className="rounded-2xl border p-5 cursor-pointer group hover:border-blue-500/40 transition-all"
            style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}
            onClick={() => navigate("/courses")}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-500/25 flex items-center justify-center">
                    <Play className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                      {enrolledIds.length > 0 ? "Continue Where You Left Off" : "Start Learning"}
                    </p>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                  {nextUpCourse?.title || "Explore Courses"}
                </h3>
                <p className="text-sm text-slate-400 mb-4">
                  Next: <span className="text-slate-300">"{nextLesson?.title || "Start from the beginning"}"</span>
                </p>
                {enrolledIds.length > 0 && nextUpCourse && (
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "hsl(222 47% 15%)" }}>
                      <div className="h-full rounded-full transition-all duration-1000" 
                        style={{ width: `${courseProgress(nextUpCourse.lessons.map(l => l.id))}%`, background: nextUpCourse.accent, boxShadow: `0 0 12px ${nextUpCourse.accent}80` }} />
                    </div>
                    <span className="text-sm font-bold shrink-0" style={{ color: nextUpCourse.accent }}>
                      {courseProgress(nextUpCourse.lessons.map(l => l.id))}%
                    </span>
                  </div>
                )}
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); navigate("/courses"); }}
                className="shrink-0 px-4 py-2 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all flex items-center gap-2 mt-8"
              >
                {enrolledIds.length > 0 ? "Resume" : "Browse"} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border p-5" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-blue-400" /> Study Minutes
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">This week — {totalMinsThisWeek} min total</p>
                </div>
                {totalMinsThisWeek > 0 && <TrendingUp className="w-4 h-4 text-green-400" />}
              </div>
              <div className="h-[140px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weekActivity} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                    <defs>
                      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 47% 16%)" vertical={false} />
                    <XAxis dataKey="day" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{ background: "hsl(222 47% 10%)", border: "1px solid hsl(222 47% 18%)", borderRadius: "10px", fontSize: "11px" }}
                      itemStyle={{ color: "#60a5fa" }}
                      labelStyle={{ color: "#94a3b8" }}
                      formatter={(v: any) => [`${v} min`, "Study Time"]}
                    />
                    <Area type="monotone" dataKey="mins" stroke="#3b82f6" strokeWidth={2} fill="url(#areaGrad)" dot={{ fill: "#3b82f6", r: 3, strokeWidth: 0 }} activeDot={{ r: 5 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border p-5" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-orange-400" /> Streak Calendar
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{streak} 🔥 current streak</p>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="grid grid-cols-7 gap-1.5 mb-1">
                  {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                    <p key={i} className="text-[9px] text-slate-600 text-center">{d}</p>
                  ))}
                </div>
                {streakDays.map((week, wi) => (
                  <div key={wi} className="grid grid-cols-7 gap-1.5">
                    {week.map((active, di) => (
                      <div
                        key={di}
                        className="aspect-square rounded-md transition-all"
                        style={{
                          background: active ? "rgba(59,130,246,0.7)" : "hsl(222 47% 13%)",
                          boxShadow: active ? "0 0 6px rgba(59,130,246,0.4)" : "none",
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-end gap-2 mt-3 text-[10px] text-slate-600">
                <div className="w-2 h-2 rounded-sm" style={{ background: "hsl(222 47% 13%)" }} />
                <span>None</span>
                <div className="w-2 h-2 rounded-sm" style={{ background: "rgba(59,130,246,0.7)" }} />
                <span>Active</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border p-5" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-purple-400" /> Skill Progress
              </h3>
              <button onClick={() => navigate("/courses")} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors">
                View courses <ChevronRight className="w-3 h-3" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {skillProgress.map((s: any, i) => (
                <div key={i} className="rounded-xl border p-4 text-center" style={{ background: "hsl(222 47% 11%)", borderColor: "hsl(222 47% 17%)" }}>
                  <div className="relative w-20 h-20 mx-auto mb-3">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="14" fill="none" stroke="hsl(222 47% 17%)" strokeWidth="3" />
                      <circle
                        cx="18" cy="18" r="14" fill="none" stroke={s.color}
                        strokeWidth="3" strokeLinecap="round"
                        strokeDasharray={`${(s.progress / 100) * 88} 88`}
                        style={{ filter: `drop-shadow(0 0 4px ${s.color}60)`, transition: "stroke-dasharray 1s ease-in-out" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-sm font-bold text-white">{s.progress}%</span>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-white truncate px-1">{s.name}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {s.progress === 100 ? "✅ Completed" : s.progress > 0 ? "In progress" : "Getting started"}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {roadmap?.careerRoadmap && (
            <div className="rounded-2xl border p-5" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-400" />
                  {hasPersonal ? "Your AI-Generated Roadmap" : "Sample Learning Roadmap"}
                </h3>
                {!hasPersonal && (
                  <button onClick={() => navigate("/onboarding")} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors">
                    Get personalized <ChevronRight className="w-3 h-3" />
                  </button>
                )}
              </div>
              <div className="relative pl-5">
                <div className="absolute left-2 top-2 bottom-2 w-0.5 rounded-full" style={{ background: "linear-gradient(to bottom, #3b82f6, #8b5cf6, transparent)" }} />
                <div className="space-y-4">
                  {roadmap.careerRoadmap.slice(0, 5).map((step: string, i: number) => (
                    <div key={i} className="flex items-start gap-3">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 -ml-2.5 border-2"
                        style={{
                          background: i === 0 ? "#3b82f6" : "hsl(222 47% 11%)",
                          borderColor: i <= 1 ? "#3b82f6" : "hsl(222 47% 20%)",
                          color: i === 0 ? "white" : "#94a3b8",
                        }}
                      >
                        {i + 1}
                      </div>
                      <p className={`text-sm leading-relaxed pt-0.5 ${i === 0 ? "text-white font-medium" : "text-slate-400"}`}>
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              {roadmap.motivationalNote && (
                <div className="mt-4 pt-4 border-t" style={{ borderColor: "hsl(222 47% 14%)" }}>
                  <p className="text-xs text-slate-500 italic">{roadmap.motivationalNote}</p>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border p-5 flex flex-col h-[320px]" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
            <div className="flex items-center justify-between mb-3 shrink-0">
              <h3 className="text-sm font-bold text-white">Today's Goals</h3>
              <span className="text-xs font-semibold text-blue-400">{doneGoals}/{goals.length}</span>
            </div>
            
            {goals.length > 0 && (
              <div className="mb-4 shrink-0">
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "hsl(222 47% 15%)" }}>
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-700"
                    style={{ width: `${(doneGoals / goals.length) * 100}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-600 mt-1">{Math.round((doneGoals / goals.length) * 100)}% complete</p>
              </div>
            )}

            <div className="flex-1 overflow-y-auto min-h-0 space-y-2 mb-4 pr-1 scrollbar-thin">
              {goals.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                  <CheckCircle2 className="w-8 h-8 text-slate-500 mb-2" />
                  <p className="text-xs text-slate-400">No goals set for today.</p>
                </div>
              ) : (
                <ul className="space-y-1">
                  {goals.map((g) => (
                    <li
                      key={g.id}
                      className="flex items-start gap-3 group py-1.5 px-2 rounded-lg hover:bg-white/5 transition-colors"
                    >
                      <button onClick={() => toggleGoal(g.id)} className="shrink-0 mt-0.5 focus:outline-none">
                        {g.done
                          ? <CheckCircle2 className="w-5 h-5 text-green-400" />
                          : <Circle className="w-5 h-5 text-slate-600 group-hover:text-blue-400 transition-colors" />
                        }
                      </button>
                      <span 
                        className={`flex-1 text-sm leading-snug transition-colors cursor-pointer ${g.done ? "text-slate-600 line-through" : "text-slate-300 group-hover:text-white"}`}
                        onClick={() => toggleGoal(g.id)}
                      >
                        {g.label}
                      </span>
                      <button 
                        onClick={() => deleteGoal(g.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-slate-600 hover:text-red-400 hover:bg-red-400/10 rounded-md transition-all shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <form onSubmit={handleAddGoal} className="mt-auto shrink-0 relative">
              <input
                type="text"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="Add a new goal..."
                className="w-full text-xs text-white bg-white/5 border rounded-xl py-2.5 pl-3 pr-10 focus:outline-none focus:border-blue-500/50 transition-colors"
                style={{ borderColor: "hsl(222 47% 18%)" }}
              />
              <button
                type="submit"
                disabled={!newGoal.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md bg-blue-500 flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-400 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="rounded-2xl border p-5" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-400" /> Recommended for You
            </h3>
            <div className="space-y-2.5">
              {(roadmap.recommendedCourses || []).slice(0, 3).map((c: any, i: number) => (
                <div
                  key={i}
                  onClick={() => navigate("/courses")}
                  className="rounded-xl border p-3 cursor-pointer hover:border-blue-500/30 transition-all group"
                  style={{ background: "hsl(222 47% 11%)", borderColor: "hsl(222 47% 17%)" }}
                >
                  <p className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors leading-snug">{c.title}</p>
                  <p className="text-[10px] text-slate-600 mt-0.5 leading-snug">{c.reason}</p>
                </div>
              ))}
              <button onClick={() => navigate("/courses")} className="w-full text-xs text-blue-400 hover:text-blue-300 text-center py-1.5 transition-colors flex items-center justify-center gap-1">
                Browse all courses <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div
            className="rounded-2xl border p-5 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, hsl(235 50% 11%) 0%, hsl(250 50% 9%) 100%)", borderColor: "hsl(235 50% 18%)" }}
          >
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-3xl" style={{ background: "radial-gradient(circle, rgba(99,102,241,0.2), transparent)" }} />
            <div className="relative z-10">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                  <MessageSquare className="w-4.5 h-4.5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">AI Mentor</p>
                  <p className="text-[10px] text-green-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> Always available
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Ask questions, get study plans, or just need motivation — I'm here 24/7 in Hindi or English.
              </p>
              <button
                onClick={() => navigate("/mentor")}
                className="w-full py-2.5 rounded-xl text-xs font-semibold text-white transition-all"
                style={{ background: "rgba(99,102,241,0.4)", border: "1px solid rgba(99,102,241,0.35)" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(99,102,241,0.6)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(99,102,241,0.4)")}
              >
                Start Chatting with AI Mentor
              </button>
            </div>
          </div>

          <div className="rounded-2xl border p-5" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-400" /> Recent Badges
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { emoji: "🌟", label: "First Steps", color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.25)" },
                { emoji: "📚", label: "Scholar", color: "#3b82f6", bg: "rgba(59,130,246,0.1)", border: "rgba(59,130,246,0.25)", locked: level < 2 },
                { emoji: "🔥", label: "5-Day", color: "#f97316", bg: "rgba(249,115,22,0.1)", border: "rgba(249,115,22,0.25)", locked: streak < 5 },
              ].map(({ emoji, label, color, bg, border, locked }) => (
                <div key={label} className="rounded-xl p-3 text-center border relative" style={{ background: bg, borderColor: border, opacity: locked ? 0.4 : 1, filter: locked ? "grayscale(100%)" : "none" }}>
                  <span className="text-xl">{emoji}</span>
                  <p className="text-[10px] font-medium mt-1.5" style={{ color: locked ? "#94a3b8" : color }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ParentDashboard() {
  const navigate = useNavigate();
  const xp = totalXP();
  const level = xpLevel();
  const streak = getStreak();
  const weekActivity = weeklyMinutes();
  const enrolledIds = getEnrolled();
  const totalMinsThisWeek = weekActivity.reduce((acc, curr) => acc + curr.mins, 0);

  const [goals, setGoals] = useState<Goal[]>(getGoals());
  const [newGoal, setNewGoal] = useState("");

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    const added = [...goals, { id: Date.now().toString(), label: `[Parent Goal] ${newGoal.trim()}`, done: false }];
    setGoals(added);
    saveGoals(added);
    setNewGoal("");
  };

  const toggleGoal = (id: string) => {
    const updated = goals.map(g => g.id === id ? { ...g, done: !g.done } : g);
    setGoals(updated);
    saveGoals(updated);
  };

  const deleteGoal = (id: string) => {
    const updated = goals.filter(g => g.id !== id);
    setGoals(updated);
    saveGoals(updated);
  };

  const activeCourses = enrolledIds.map(id => ALL_COURSES.find(c => c.id === id)).filter(Boolean);

  return (
    <div className="p-5 space-y-5 max-w-screen-xl mx-auto">
      <div className="rounded-2xl p-6 border text-white" style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)", borderColor: "#1e40af" }}>
        <h2 className="text-2xl font-bold">Parent Dashboard 👨‍👩‍👧‍👦</h2>
        <p className="text-blue-300 text-sm mt-1">Monitor your child's progress, view active statistics, and assign homework goals.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-xl border p-4 bg-slate-900/50 border-slate-800">
          <p className="text-xs text-slate-500 font-semibold uppercase">Child Profile</p>
          <p className="text-xl font-bold text-white mt-1">Rohan Sharma</p>
          <span className="text-[10px] text-blue-400 font-semibold">Grade 8 Student</span>
        </div>
        <div className="rounded-xl border p-4 bg-slate-900/50 border-slate-800">
          <p className="text-xs text-slate-500 font-semibold uppercase">Study Streak</p>
          <p className="text-xl font-bold text-white mt-1">{streak} Days 🔥</p>
          <p className="text-[10px] text-slate-400">Consistent learning streak</p>
        </div>
        <div className="rounded-xl border p-4 bg-slate-900/50 border-slate-800">
          <p className="text-xs text-slate-500 font-semibold uppercase">Total XP</p>
          <p className="text-xl font-bold text-white mt-1">{xp} XP ⭐</p>
          <p className="text-[10px] text-slate-400">Level {level} status</p>
        </div>
        <div className="rounded-xl border p-4 bg-slate-900/50 border-slate-800">
          <p className="text-xs text-slate-500 font-semibold uppercase">Study Time</p>
          <p className="text-xl font-bold text-white mt-1">{totalMinsThisWeek} Mins</p>
          <p className="text-[10px] text-slate-400">Spent learning this week</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl border p-5 bg-slate-900/50 border-slate-800">
            <h3 className="text-sm font-bold text-white mb-4">Child's Active Courses</h3>
            {activeCourses.length === 0 ? (
              <p className="text-sm text-slate-400">Rohan is not enrolled in any courses yet.</p>
            ) : (
              <div className="space-y-4">
                {activeCourses.map(course => {
                  if (!course) return null;
                  const pct = courseProgress(course.lessons.map(l => l.id));
                  return (
                    <div key={course.id} className="space-y-2">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-white">{course.title}</span>
                        <span className="text-blue-400">{pct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-2xl border p-5 bg-slate-900/50 border-slate-800">
            <h3 className="text-sm font-bold text-white mb-4">Child's Study Minutes</h3>
            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weekActivity} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                  <defs>
                    <linearGradient id="parentChartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="day" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #334155" }} />
                  <Area type="monotone" dataKey="mins" stroke="#3b82f6" strokeWidth={2} fill="url(#parentChartGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border p-5 bg-slate-900/50 border-slate-800 flex flex-col h-[320px]">
            <h3 className="text-sm font-bold text-white mb-3">Assign Homework & Goals</h3>
            <div className="flex-1 overflow-y-auto mb-4 space-y-2 pr-1 scrollbar-thin">
              {goals.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-8">No goals set. Assign tasks below!</p>
              ) : (
                <ul className="space-y-2">
                  {goals.map(g => (
                    <li key={g.id} className="flex items-start justify-between gap-3 group bg-white/5 p-2 rounded-lg">
                      <div className="flex items-center gap-2">
                        <button onClick={() => toggleGoal(g.id)}>
                          {g.done ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Circle className="w-4 h-4 text-slate-500" />}
                        </button>
                        <span className={`text-xs ${g.done ? "line-through text-slate-500" : "text-slate-300"}`}>{g.label}</span>
                      </div>
                      <button onClick={() => deleteGoal(g.id)} className="text-slate-500 hover:text-red-400">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <form onSubmit={handleAddGoal} className="relative">
              <input
                type="text"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="Assign a task to Rohan..."
                className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-xl py-2 pl-3 pr-10 focus:outline-none focus:border-blue-500"
              />
              <button type="submit" disabled={!newGoal.trim()} className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center text-white">
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="rounded-2xl border p-5 bg-indigo-950/20 border-indigo-900/50">
            <h3 className="text-sm font-bold text-white mb-2">AI Mentor Insights</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              "Rohan is highly active in Web Development, completing 4 lessons this week. He needs more practice in JavaScript DOM Manipulation. Suggestion: Encourage Rohan to complete the HTML & CSS Quiz this evening."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TeacherDashboard() {
  const navigate = useNavigate();
  const [goals, setGoals] = useState<Goal[]>(getGoals());
  const [newGoal, setNewGoal] = useState("");

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    const added = [...goals, { id: Date.now().toString(), label: `[Teacher Assigned] ${newGoal.trim()}`, done: false }];
    setGoals(added);
    saveGoals(added);
    setNewGoal("");
  };

  const toggleGoal = (id: string) => {
    const updated = goals.map(g => g.id === id ? { ...g, done: !g.done } : g);
    setGoals(updated);
    saveGoals(updated);
  };

  const deleteGoal = (id: string) => {
    const updated = goals.filter(g => g.id !== id);
    setGoals(updated);
    saveGoals(updated);
  };

  const mockStudents = [
    { name: "Rohan Sharma", course: "Web Development", progress: 45, streak: 5, status: "Active" },
    { name: "Ananya Patel", course: "Python Programming", progress: 18, streak: 2, status: "Needs Help" },
    { name: "Amit Kumar", course: "Digital Literacy", progress: 80, streak: 7, status: "Excellent" },
    { name: "Priya Singh", course: "Financial Literacy", progress: 0, streak: 0, status: "Inactive" },
  ];

  const classMinutes = [
    { day: "Mon", mins: 120 },
    { day: "Tue", mins: 210 },
    { day: "Wed", mins: 150 },
    { day: "Thu", mins: 240 },
    { day: "Fri", mins: 180 },
    { day: "Sat", mins: 90 },
    { day: "Sun", mins: 60 },
  ];

  return (
    <div className="p-5 space-y-5 max-w-screen-xl mx-auto">
      <div className="rounded-2xl p-6 border text-white" style={{ background: "linear-gradient(135deg, #134e5e 0%, #0f172a 100%)", borderColor: "#134e5e" }}>
        <h2 className="text-2xl font-bold">Teacher Dashboard 🎓</h2>
        <p className="text-teal-300 text-sm mt-1">Manage your active classes, monitor student analytics, and assign homework tasks.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-xl border p-4 bg-slate-900/50 border-slate-800">
          <p className="text-xs text-slate-500 font-semibold uppercase">Total Students</p>
          <p className="text-xl font-bold text-white mt-1">28 Students</p>
          <span className="text-[10px] text-teal-400 font-semibold">Class Grade 8-A</span>
        </div>
        <div className="rounded-xl border p-4 bg-slate-900/50 border-slate-800">
          <p className="text-xs text-slate-500 font-semibold uppercase">Active Learners</p>
          <p className="text-xl font-bold text-white mt-1">24 / 28</p>
          <p className="text-[10px] text-slate-400">Consistent this week</p>
        </div>
        <div className="rounded-xl border p-4 bg-slate-900/50 border-slate-800">
          <p className="text-xs text-slate-500 font-semibold uppercase">Avg Completion Rate</p>
          <p className="text-xl font-bold text-white mt-1">64%</p>
          <p className="text-[10px] text-slate-400">Across all courses</p>
        </div>
        <div className="rounded-xl border p-4 bg-slate-900/50 border-slate-800">
          <p className="text-xs text-slate-500 font-semibold uppercase">Quiz Pass Rate</p>
          <p className="text-xl font-bold text-white mt-1">85%</p>
          <p className="text-[10px] text-slate-400">Avg on first attempts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl border p-5 bg-slate-900/50 border-slate-800 overflow-x-auto">
            <h3 className="text-sm font-bold text-white mb-4">Student Progress Directory</h3>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-slate-500 border-b border-slate-800">
                  <th className="pb-3">Student Name</th>
                  <th className="pb-3">Active Course</th>
                  <th className="pb-3">Progress</th>
                  <th className="pb-3">Streak</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {mockStudents.map((s, idx) => (
                  <tr key={idx} className="hover:bg-white/5">
                    <td className="py-3 font-semibold text-white">{s.name}</td>
                    <td className="py-3">{s.course}</td>
                    <td className="py-3 font-bold text-teal-400">{s.progress}%</td>
                    <td className="py-3">{s.streak} Days 🔥</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] ${
                        s.status === "Excellent" ? "bg-green-500/10 text-green-400 border border-green-500/20" :
                        s.status === "Active" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" :
                        s.status === "Needs Help" ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20" :
                        "bg-red-500/10 text-red-400 border border-red-500/20"
                      }`}>
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border p-5 bg-slate-900/50 border-slate-800">
            <h3 className="text-sm font-bold text-white mb-4">Class Study Minutes (Weekly)</h3>
            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={classMinutes} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                  <defs>
                    <linearGradient id="teacherChartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="day" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #334155" }} />
                  <Area type="monotone" dataKey="mins" stroke="#0d9488" strokeWidth={2} fill="url(#teacherChartGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border p-5 bg-slate-900/50 border-slate-800 flex flex-col h-[320px]">
            <h3 className="text-sm font-bold text-white mb-3">Assign Homework to Class</h3>
            <div className="flex-1 overflow-y-auto mb-4 space-y-2 pr-1 scrollbar-thin">
              {goals.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-8">No homework assigned yet.</p>
              ) : (
                <ul className="space-y-2">
                  {goals.map(g => (
                    <li key={g.id} className="flex items-start justify-between gap-3 group bg-white/5 p-2 rounded-lg">
                      <div className="flex items-center gap-2">
                        <button onClick={() => toggleGoal(g.id)}>
                          {g.done ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Circle className="w-4 h-4 text-slate-500" />}
                        </button>
                        <span className={`text-xs ${g.done ? "line-through text-slate-500" : "text-slate-300"}`}>{g.label}</span>
                      </div>
                      <button onClick={() => deleteGoal(g.id)} className="text-slate-500 hover:text-red-400">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <form onSubmit={handleAddGoal} className="relative">
              <input
                type="text"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="Assign class task..."
                className="w-full text-xs text-white bg-slate-950 border border-slate-800 rounded-xl py-2 pl-3 pr-10 focus:outline-none focus:border-teal-500"
              />
              <button type="submit" disabled={!newGoal.trim()} className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md bg-teal-600 flex items-center justify-center text-white">
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="rounded-2xl border p-5 bg-teal-950/20 border-teal-900/50">
            <h3 className="text-sm font-bold text-white mb-2">Class Recommendation</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              "Based on recent quizzes, 4 students are struggling with CSS Box Model. Consider doing a 15-minute quick recap session on this topic tomorrow."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const role = sessionStorage.getItem("userRole") || "STUDENT";
  
  if (role === "PARENT") {
    return <ParentDashboardPage />;
  }
  if (role === "TEACHER") {
    return <TeacherDashboardPage />;
  }
  return <StudentDashboard />;
}
