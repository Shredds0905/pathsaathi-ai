import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, Radar
} from "recharts";
import {
  Users, BookOpen, CheckCircle2, Circle, Plus, X, TrendingUp,
  MessageSquare, Bell, Calendar, Award, AlertCircle, Search,
  FileText, Zap, Megaphone, Edit3, Clock, ChevronRight, Brain
} from "lucide-react";
import { weeklyMinutes, getGoals, saveGoals } from "../lib/store";
import type { Goal } from "../lib/store";

const CARD = { background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" };
const CARD_INNER = { background: "hsl(222 47% 11%)", borderColor: "hsl(222 47% 17%)" };

// ─── Mock Data ────────────────────────────────────────────────────────────────

const mockStudents = [
  { id: 1, name: "Rohan Sharma", course: "Web Development", progress: 65, streak: 7, score: 88, status: "Excellent" },
  { id: 2, name: "Ananya Patel", course: "Python Basics", progress: 32, streak: 2, score: 55, status: "Needs Help" },
  { id: 3, name: "Amit Kumar", course: "Digital Literacy", progress: 80, streak: 14, score: 92, status: "Excellent" },
  { id: 4, name: "Priya Singh", course: "Financial Literacy", progress: 10, streak: 0, score: 40, status: "Inactive" },
  { id: 5, name: "Vikram Joshi", course: "Web Development", progress: 55, streak: 5, score: 72, status: "Active" },
  { id: 6, name: "Sneha Reddy", course: "English Comm.", progress: 90, streak: 21, score: 95, status: "Excellent" },
];

const classPerformance = [
  { day: "Mon", avg: 72 }, { day: "Tue", avg: 68 }, { day: "Wed", avg: 80 },
  { day: "Thu", avg: 75 }, { day: "Fri", avg: 85 }, { day: "Sat", avg: 60 }, { day: "Sun", avg: 45 },
];

const subjectStrength = [
  { subject: "HTML/CSS", score: 82 }, { subject: "JavaScript", score: 65 },
  { subject: "Python", score: 58 }, { subject: "Logic", score: 74 }, { subject: "English", score: 88 },
];

const assignments = [
  { id: 1, title: "Build a Portfolio Page", due: "Tomorrow", submissions: 18, total: 28, status: "active" },
  { id: 2, title: "Python Functions Quiz", due: "Friday", submissions: 25, total: 28, status: "active" },
  { id: 3, title: "JavaScript DOM Exercise", due: "Completed", submissions: 27, total: 28, status: "done" },
];

const announcements = [
  { id: 1, title: "Unit Test next Monday", body: "Covers HTML, CSS Flexbox & Grid. 30 marks total.", time: "1h ago", type: "warning" },
  { id: 2, title: "Holiday on 26th July", body: "School will remain closed. Self-study assignments will be given.", time: "Yesterday", type: "info" },
];

const calendarEvents = [
  { date: "18 Jul", event: "Python Quiz", type: "quiz" },
  { date: "21 Jul", event: "Web Dev Assignment Due", type: "assignment" },
  { date: "25 Jul", event: "Parent-Teacher Meeting", type: "meeting" },
  { date: "28 Jul", event: "Unit Test", type: "exam" },
];

// ─── Status Badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    "Excellent": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    "Active": "bg-blue-500/10 text-blue-400 border-blue-500/20",
    "Needs Help": "bg-amber-500/10 text-amber-400 border-amber-500/20",
    "Inactive": "bg-red-500/10 text-red-400 border-red-500/20",
  };
  return (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${map[status] || ""}`}>
      {status}
    </span>
  );
}

// ─── Event Type Badge ─────────────────────────────────────────────────────────
function EventBadge({ type }: { type: string }) {
  const map: Record<string, { color: string; bg: string }> = {
    quiz: { color: "text-blue-400", bg: "bg-blue-500/10" },
    assignment: { color: "text-amber-400", bg: "bg-amber-500/10" },
    meeting: { color: "text-purple-400", bg: "bg-purple-500/10" },
    exam: { color: "text-red-400", bg: "bg-red-500/10" },
  };
  const { color, bg } = map[type] || { color: "text-slate-400", bg: "bg-slate-500/10" };
  return (
    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${color} ${bg}`}>
      {type}
    </span>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function TeacherDashboard() {
  const navigate = useNavigate();
  const weekActivity = weeklyMinutes();
  const [search, setSearch] = useState("");
  const [goals, setGoals] = useState<Goal[]>(getGoals());
  const [newGoal, setNewGoal] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState<string | null>(null);
  const [announcementText, setAnnouncementText] = useState("");

  const filteredStudents = mockStudents.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.course.toLowerCase().includes(search.toLowerCase())
  );

  const activeStudents = mockStudents.filter(s => s.status !== "Inactive").length;
  const avgScore = Math.round(mockStudents.reduce((a, s) => a + s.score, 0) / mockStudents.length);
  const pendingSubs = assignments.filter(a => a.status === "active").reduce((a, x) => a + (x.total - x.submissions), 0);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    const added = [...goals, { id: Date.now().toString(), label: `[Class Task] ${newGoal.trim()}`, done: false }];
    setGoals(added);
    saveGoals(added);
    setNewGoal("");
  };
  const toggleGoal = (id: string) => {
    const updated = goals.map(g => g.id === id ? { ...g, done: !g.done } : g);
    setGoals(updated); saveGoals(updated);
  };
  const deleteGoal = (id: string) => {
    const updated = goals.filter(g => g.id !== id);
    setGoals(updated); saveGoals(updated);
  };

  const handleAiGenerate = (type: string) => {
    setAiLoading(true);
    setAiOutput(null);
    setTimeout(() => {
      const outputs: Record<string, string> = {
        lesson: "📘 **Lesson Plan: JavaScript Functions**\n\nObjective: Understand function declaration, expression, and arrow functions.\n\n**Duration:** 45 min\n• (10 min) Recap variables and loops\n• (15 min) Explain function types with live code demo\n• (15 min) Practice: Students write 3 functions\n• (5 min) Q&A + assign homework",
        quiz: "📝 **Quiz: HTML Basics (10 Questions)**\n\n1. What does HTML stand for?\n2. Which tag creates a paragraph?\n3. How do you add an image in HTML?\n4. What is the purpose of the `<head>` tag?\n5. How do you create an unordered list?\n...and 5 more questions generated!",
        notes: "📖 **Notes: CSS Flexbox**\n\n**Flexbox** is a CSS layout model for arranging items in a row or column.\n\n**Key Properties:**\n• `display: flex` — enables flex on container\n• `justify-content` — horizontal alignment\n• `align-items` — vertical alignment\n• `flex-wrap` — wrapping behavior",
        paper: "📄 **Question Paper: Web Dev Unit 1 (30 Marks)**\n\nSection A (10 marks): MCQ on HTML tags\nSection B (10 marks): Short answers on CSS properties\nSection C (10 marks): Practical — Build a navigation bar using Flexbox",
      };
      setAiOutput(outputs[type] || "Generating content...");
      setAiLoading(false);
    }, 1800);
  };

  return (
    <div className="p-5 space-y-6 max-w-screen-xl mx-auto">
      {/* ── Hero Banner ────────────────────────────────────────────────────── */}
      <div
        className="rounded-2xl p-6 relative overflow-hidden border shadow-2xl"
        style={{ background: "linear-gradient(135deg, hsl(170 60% 10%) 0%, hsl(200 55% 8%) 100%)", borderColor: "hsl(170 55% 20%)" }}
      >
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl opacity-20" style={{ background: "radial-gradient(circle, #0d9488, transparent)" }} />
        <div className="absolute bottom-0 left-1/3 w-48 h-48 rounded-full blur-3xl opacity-10" style={{ background: "radial-gradient(circle, #06b6d4, transparent)" }} />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 bg-teal-500/15 border border-teal-500/25 rounded-full px-3 py-1">
                🎓 Teacher Portal
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
              Welcome back, Ms. Sharma!
            </h2>
            <p className="text-slate-400 text-sm mt-1.5">Class 8-A • 28 Students • Web Dev & Python Courses</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => navigate("/mentor")}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-teal-600 hover:bg-teal-500 text-white transition-all flex items-center gap-2 shadow-lg shadow-teal-600/20"
            >
              <Brain className="w-4 h-4" /> AI Assistant
            </button>
            <button className="px-4 py-2 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/15 border border-white/10 text-white transition-all flex items-center gap-2">
              <Megaphone className="w-4 h-4" /> Announce
            </button>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
          {[
            { icon: Users, val: `${mockStudents.length}`, label: "Total Students", color: "text-teal-400" },
            { icon: TrendingUp, val: `${activeStudents}`, label: "Active Today", color: "text-green-400" },
            { icon: FileText, val: `${pendingSubs}`, label: "Pending Submissions", color: "text-amber-400" },
            { icon: Award, val: `${avgScore}%`, label: "Avg. Score", color: "text-blue-400" },
          ].map(({ icon: Icon, val, label, color }) => (
            <div key={label} className="rounded-xl px-3 py-2.5 text-center" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <Icon className={`w-4 h-4 ${color} mx-auto mb-1`} />
              <p className="text-lg font-bold text-white">{val}</p>
              <p className="text-[10px] text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Main Grid ──────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          
          {/* Student Management */}
          <div className="rounded-2xl border p-5" style={CARD}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-teal-400" /> Student Directory
              </h3>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search students..."
                  className="text-xs text-white bg-white/5 border rounded-xl py-1.5 pl-8 pr-3 focus:outline-none focus:border-teal-500/50 transition-colors w-44"
                  style={{ borderColor: "hsl(222 47% 18%)" }}
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-500 border-b" style={{ borderColor: "hsl(222 47% 14%)" }}>
                    <th className="pb-3 font-semibold">Student</th>
                    <th className="pb-3 font-semibold">Course</th>
                    <th className="pb-3 font-semibold">Progress</th>
                    <th className="pb-3 font-semibold">Score</th>
                    <th className="pb-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "hsl(222 47% 12%)" }}>
                  {filteredStudents.map(s => (
                    <tr key={s.id} className="hover:bg-white/5 transition-colors group cursor-pointer">
                      <td className="py-2.5 font-semibold text-white">{s.name}</td>
                      <td className="py-2.5 text-slate-400">{s.course}</td>
                      <td className="py-2.5">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: "hsl(222 47% 15%)" }}>
                            <div className="h-full rounded-full bg-teal-500" style={{ width: `${s.progress}%` }} />
                          </div>
                          <span className="text-teal-400 font-semibold">{s.progress}%</span>
                        </div>
                      </td>
                      <td className="py-2.5 font-bold text-white">{s.score}%</td>
                      <td className="py-2.5"><StatusBadge status={s.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredStudents.length === 0 && (
                <p className="text-center text-slate-500 text-xs py-6">No students found.</p>
              )}
            </div>
          </div>

          {/* Analytics Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border p-5" style={CARD}>
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-teal-400" /> Class Avg. Performance
              </h3>
              <div className="h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={classPerformance} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                    <defs>
                      <linearGradient id="teacherChartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 47% 14%)" vertical={false} />
                    <XAxis dataKey="day" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} domain={[0, 100]} />
                    <Tooltip contentStyle={{ background: "hsl(222 47% 10%)", border: "1px solid hsl(222 47% 18%)", borderRadius: "8px" }} itemStyle={{ color: "#2dd4bf" }} formatter={(v: any) => [`${v}%`, "Avg Score"]} />
                    <Area type="monotone" dataKey="avg" stroke="#0d9488" strokeWidth={2} fill="url(#teacherChartGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border p-5" style={CARD}>
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Brain className="w-4 h-4 text-purple-400" /> Subject Strengths
              </h3>
              <div className="h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={subjectStrength}>
                    <PolarGrid stroke="hsl(222 47% 18%)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: "#64748b", fontSize: 9 }} />
                    <Radar name="Score" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} />
                    <Tooltip contentStyle={{ background: "hsl(222 47% 10%)", border: "1px solid hsl(222 47% 18%)", borderRadius: "8px" }} formatter={(v: any) => [`${v}%`, "Class Avg"]} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Assignment Management */}
          <div className="rounded-2xl border p-5" style={CARD}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-400" /> Assignment Tracker
              </h3>
              <button className="text-xs text-teal-400 hover:text-teal-300 flex items-center gap-1 transition-colors">
                <Plus className="w-3.5 h-3.5" /> Create New
              </button>
            </div>
            <div className="space-y-3">
              {assignments.map(a => (
                <div key={a.id} className="rounded-xl border p-4 group hover:border-teal-500/25 transition-all" style={CARD_INNER}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-white">{a.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Due: {a.due}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "hsl(222 47% 15%)" }}>
                          <div className="h-full rounded-full bg-teal-500 transition-all duration-700" style={{ width: `${(a.submissions / a.total) * 100}%` }} />
                        </div>
                        <span className="text-[10px] text-slate-400 shrink-0">{a.submissions}/{a.total} submitted</span>
                      </div>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <button className="p-1.5 rounded-lg text-slate-500 hover:text-teal-400 hover:bg-teal-500/10 transition-all">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right Sidebar ───────────────────────────────────────────────── */}
        <div className="space-y-6">
          
          {/* AI Teacher Assistant */}
          <div
            className="rounded-2xl border p-5 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, hsl(170 50% 11%) 0%, hsl(195 55% 9%) 100%)", borderColor: "hsl(170 50% 22%)" }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-30" style={{ background: "radial-gradient(circle, #0d9488, transparent)" }} />
            <div className="relative z-10">
              <h3 className="text-sm font-bold text-white mb-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                AI Teacher Assistant
              </h3>
              <p className="text-[11px] text-teal-300/70 mb-4">Generate content instantly</p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: "lesson", icon: BookOpen, label: "Lesson Plan" },
                  { key: "quiz", icon: Zap, label: "Quiz" },
                  { key: "notes", icon: FileText, label: "Notes" },
                  { key: "paper", icon: Edit3, label: "Question Paper" },
                ].map(({ key, icon: Icon, label }) => (
                  <button
                    key={key}
                    onClick={() => handleAiGenerate(key)}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-white border transition-all hover:-translate-y-0.5 hover:shadow-lg"
                    style={{ background: "rgba(13,148,136,0.15)", borderColor: "rgba(13,148,136,0.3)" }}
                  >
                    <Icon className="w-3.5 h-3.5 text-teal-400" /> {label}
                  </button>
                ))}
              </div>

              {aiLoading && (
                <div className="mt-4 flex items-center gap-2 text-xs text-teal-300">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                  Generating...
                </div>
              )}
              {aiOutput && !aiLoading && (
                <div className="mt-4 bg-black/20 rounded-xl p-3 border border-white/5">
                  <p className="text-xs text-slate-300 whitespace-pre-line leading-relaxed">{aiOutput}</p>
                </div>
              )}
            </div>
          </div>

          {/* Announcements */}
          <div className="rounded-2xl border p-5" style={CARD}>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-amber-400" /> Announcements
            </h3>
            <div className="space-y-3 mb-4">
              {announcements.map(a => (
                <div key={a.id} className="rounded-xl border p-3" style={CARD_INNER}>
                  <div className="flex items-start gap-2">
                    <AlertCircle className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${a.type === "warning" ? "text-amber-400" : "text-blue-400"}`} />
                    <div>
                      <p className="text-xs font-semibold text-white">{a.title}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">{a.body}</p>
                      <p className="text-[9px] text-slate-600 mt-1">{a.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={announcementText}
                onChange={(e) => setAnnouncementText(e.target.value)}
                placeholder="Post an announcement..."
                className="flex-1 text-xs text-white bg-white/5 border rounded-xl py-2 pl-3 pr-3 focus:outline-none focus:border-amber-500/50 transition-colors"
                style={{ borderColor: "hsl(222 47% 18%)" }}
              />
              <button
                onClick={() => setAnnouncementText("")}
                className="px-3 py-2 rounded-xl bg-amber-600/20 border border-amber-500/30 text-amber-400 text-xs font-semibold hover:bg-amber-600/30 transition-all"
              >
                Post
              </button>
            </div>
          </div>

          {/* Calendar */}
          <div className="rounded-2xl border p-5" style={CARD}>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-400" /> Upcoming Events
            </h3>
            <div className="space-y-2.5">
              {calendarEvents.map((ev, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl border hover:border-blue-500/20 transition-all group" style={CARD_INNER}>
                  <div className="text-center shrink-0 min-w-[36px]">
                    <p className="text-[9px] text-slate-500 font-semibold">{ev.date.split(" ")[1]}</p>
                    <p className="text-sm font-bold text-white leading-tight">{ev.date.split(" ")[0]}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{ev.event}</p>
                    <EventBadge type={ev.type} />
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-400 transition-colors shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Task Manager */}
          <div className="rounded-2xl border p-5 flex flex-col h-[280px]" style={CARD}>
            <div className="flex items-center justify-between mb-3 shrink-0">
              <h3 className="text-sm font-bold text-white">Class Tasks</h3>
              <span className="text-xs text-teal-400">{goals.filter(g => g.done).length}/{goals.length}</span>
            </div>
            <div className="flex-1 overflow-y-auto mb-3 pr-1 scrollbar-thin">
              {goals.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                  <CheckCircle2 className="w-7 h-7 text-slate-500 mb-2" />
                  <p className="text-xs text-slate-400">No tasks yet</p>
                </div>
              ) : (
                <ul className="space-y-1.5">
                  {goals.map(g => (
                    <li key={g.id} className="flex items-start gap-2.5 group p-2 rounded-lg hover:bg-white/5 transition-colors">
                      <button onClick={() => toggleGoal(g.id)} className="mt-0.5 shrink-0">
                        {g.done ? <CheckCircle2 className="w-4 h-4 text-teal-400" /> : <Circle className="w-4 h-4 text-slate-600 group-hover:text-teal-400 transition-colors" />}
                      </button>
                      <span className={`flex-1 text-xs leading-snug ${g.done ? "line-through text-slate-600" : "text-slate-300"}`}>{g.label}</span>
                      <button onClick={() => deleteGoal(g.id)} className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-400 transition-all shrink-0">
                        <X className="w-3 h-3" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <form onSubmit={handleAddGoal} className="shrink-0 relative">
              <input
                type="text"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="Add class task..."
                className="w-full text-xs text-white bg-white/5 border rounded-xl py-2.5 pl-3 pr-10 focus:outline-none focus:border-teal-500/50 transition-colors"
                style={{ borderColor: "hsl(222 47% 18%)" }}
              />
              <button type="submit" disabled={!newGoal.trim()} className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-teal-600 flex items-center justify-center text-white hover:bg-teal-500 disabled:opacity-50 transition-colors">
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
