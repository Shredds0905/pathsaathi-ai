import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from "recharts";
import {
  CheckCircle2, Circle, Plus, X, BookOpen, TrendingUp,
  MessageSquare, Bell, Calendar, Download, Award, AlertCircle,
  Clock
} from "lucide-react";
import {
  totalXP, xpLevel, getStreak, weeklyMinutes, courseProgress,
  getEnrolled, getGoals, saveGoals
} from "../lib/store";
import type { Goal } from "../lib/store";
import { ALL_COURSES } from "./Courses";

export default function ParentDashboard() {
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
    const added = [...goals, { id: Date.now().toString(), label: `[Assigned] ${newGoal.trim()}`, done: false }];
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

  const quizScores = [
    { subject: "HTML Basics", score: 85 },
    { subject: "CSS Grid", score: 60 },
    { subject: "JS Intro", score: 92 }
  ];

  return (
    <div className="p-5 space-y-6 max-w-screen-xl mx-auto">
      {/* ── Hero / Header ─────────────────────────────────────────────────── */}
      <div 
        className="rounded-2xl p-6 relative overflow-hidden border shadow-2xl"
        style={{
          background: "linear-gradient(135deg, hsl(230 60% 12%) 0%, hsl(250 60% 10%) 100%)",
          borderColor: "hsl(230 60% 20%)"
        }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20" style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }} />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-300 bg-purple-500/15 border border-purple-500/25 rounded-full px-3 py-1">
                Parent Portal 👨‍👩‍👧‍👦
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
              Monitor Rohan's Growth
            </h2>
            <p className="text-slate-400 text-sm mt-1.5 max-w-md">
              Grade 8 • Active Learner • Joined Jan 2025
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/15 border border-white/10 text-white transition-all flex items-center gap-2">
              <MessageSquare className="w-4 h-4" /> Message Teacher
            </button>
            <button className="px-4 py-2 rounded-xl text-sm font-semibold bg-purple-600 hover:bg-purple-500 text-white transition-all flex items-center gap-2 shadow-lg shadow-purple-600/20">
              <Download className="w-4 h-4" /> Download Report
            </button>
          </div>
        </div>
      </div>

      {/* ── Stats Grid ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Study Streak", value: `${streak} Days`, icon: Clock, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20" },
          { label: "Total XP", value: xp.toLocaleString(), icon: Award, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
          { label: "Weekly Mins", value: totalMinsThisWeek, icon: TrendingUp, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
          { label: "Attendance", value: "95%", icon: Calendar, color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" }
        ].map((stat, i) => (
          <div key={i} className="rounded-2xl border p-4 transition-all hover:-translate-y-1" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center border mb-3 ${stat.bg} ${stat.border}`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <p className="text-xl font-bold text-white">{stat.value}</p>
            <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ── Main Content Column ─────────────────────────────────────────── */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active Courses */}
          <div className="rounded-2xl border p-5" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-400" /> Subject-wise Progress
              </h3>
            </div>
            {activeCourses.length === 0 ? (
              <div className="text-center py-8 opacity-50">
                <BookOpen className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                <p className="text-sm text-slate-400">Not enrolled in any courses yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {activeCourses.map(course => {
                  if (!course) return null;
                  const pct = courseProgress(course.lessons.map(l => l.id));
                  return (
                    <div key={course.id} className="group">
                      <div className="flex justify-between items-end mb-2">
                        <div>
                          <p className="text-sm font-semibold text-white">{course.title}</p>
                          <p className="text-[10px] text-slate-500">{course.lessons.length} lessons total</p>
                        </div>
                        <span className="text-xs font-bold" style={{ color: course.accent }}>{pct}%</span>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden" style={{ background: "hsl(222 47% 15%)" }}>
                        <div className="h-full transition-all duration-1000 relative" style={{ width: `${pct}%`, background: course.accent }}>
                          <div className="absolute inset-0 bg-white/20" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Study Time Chart */}
            <div className="rounded-2xl border p-5" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
              <h3 className="text-sm font-bold text-white mb-4">Learning Activity</h3>
              <div className="h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weekActivity} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                    <defs>
                      <linearGradient id="parentChartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 47% 14%)" vertical={false} />
                    <XAxis dataKey="day" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ background: "hsl(222 47% 10%)", border: "1px solid hsl(222 47% 18%)", borderRadius: "8px" }} itemStyle={{ color: "#a78bfa" }} />
                    <Area type="monotone" dataKey="mins" stroke="#8b5cf6" strokeWidth={2} fill="url(#parentChartGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quiz Performance */}
            <div className="rounded-2xl border p-5" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
              <h3 className="text-sm font-bold text-white mb-4">Recent Quiz Scores</h3>
              <div className="h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={quizScores} margin={{ top: 5, right: 5, left: -30, bottom: 0 }} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 47% 14%)" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis dataKey="subject" type="category" stroke="#e2e8f0" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ background: "hsl(222 47% 10%)", border: "1px solid hsl(222 47% 18%)", borderRadius: "8px" }} cursor={{ fill: "rgba(255,255,255,0.05)" }} />
                    <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                      {quizScores.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.score > 80 ? "#10b981" : entry.score > 60 ? "#f59e0b" : "#ef4444"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* ── Side Column ─────────────────────────────────────────────────── */}
        <div className="space-y-6">
          
          {/* AI Parent Assistant */}
          <div 
            className="rounded-2xl border p-5 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, hsl(260 50% 14%) 0%, hsl(280 50% 10%) 100%)", borderColor: "hsl(260 50% 25%)" }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-30" style={{ background: "radial-gradient(circle, #c084fc, transparent)" }} />
            <div className="relative z-10">
              <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                AI Assistant Insights
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed italic border-l-2 border-purple-500/50 pl-3 py-1">
                "Rohan is showing excellent consistency! However, his CSS Grid quiz score (60%) indicates he needs more practice there.
                <br/><br/>
                💡 **Action:** I recommend assigning him the 'CSS Layouts' review module for tomorrow."
              </p>
            </div>
          </div>

          {/* Homework & Tasks */}
          <div className="rounded-2xl border p-5 flex flex-col h-[320px]" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
            <div className="flex justify-between items-center mb-4 shrink-0">
              <h3 className="text-sm font-bold text-white">Homework Status</h3>
              <span className="text-xs bg-white/5 border px-2 py-0.5 rounded-full text-slate-300" style={{ borderColor: "hsl(222 47% 18%)" }}>
                {goals.filter(g => g.done).length}/{goals.length} Done
              </span>
            </div>
            
            <div className="flex-1 overflow-y-auto mb-4 space-y-2 pr-1 scrollbar-thin">
              {goals.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                  <CheckCircle2 className="w-8 h-8 text-slate-500 mb-2" />
                  <p className="text-xs text-slate-400">All caught up!</p>
                </div>
              ) : (
                <ul className="space-y-1.5">
                  {goals.map(g => (
                    <li key={g.id} className="flex items-start justify-between gap-3 group bg-white/5 p-2.5 rounded-xl border border-transparent hover:border-slate-700 transition-colors">
                      <div className="flex items-start gap-2.5 flex-1 min-w-0">
                        <button onClick={() => toggleGoal(g.id)} className="mt-0.5 shrink-0">
                          {g.done ? <CheckCircle2 className="w-4.5 h-4.5 text-green-400" /> : <Circle className="w-4.5 h-4.5 text-slate-500 group-hover:text-purple-400 transition-colors" />}
                        </button>
                        <span className={`text-sm leading-snug break-words ${g.done ? "line-through text-slate-500" : "text-slate-200"}`}>{g.label}</span>
                      </div>
                      <button onClick={() => deleteGoal(g.id)} className="text-slate-600 hover:text-red-400 p-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                        <X className="w-3.5 h-3.5" />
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
                placeholder="Assign new task..."
                className="w-full text-sm text-white bg-white/5 border rounded-xl py-2.5 pl-3 pr-10 focus:outline-none focus:border-purple-500/50 transition-colors"
                style={{ borderColor: "hsl(222 47% 18%)" }}
              />
              <button type="submit" disabled={!newGoal.trim()} className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-purple-600 flex items-center justify-center text-white hover:bg-purple-500 disabled:opacity-50 transition-colors">
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Teacher Feedback / Notifications */}
          <div className="rounded-2xl border p-5" style={{ background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" }}>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Bell className="w-4 h-4 text-blue-400" /> Recent Updates
            </h3>
            <div className="space-y-3">
              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 border border-blue-500/20">
                  <span className="text-xs">👩‍🏫</span>
                </div>
                <div>
                  <p className="text-sm text-white font-medium">Ms. Sharma</p>
                  <p className="text-xs text-slate-400 leading-relaxed">Rohan has been very attentive in class this week. Great job!</p>
                  <p className="text-[10px] text-slate-500 mt-1">2 hours ago</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center shrink-0 border border-yellow-500/20">
                  <AlertCircle className="w-3.5 h-3.5 text-yellow-500" />
                </div>
                <div>
                  <p className="text-sm text-white font-medium">Upcoming Test</p>
                  <p className="text-xs text-slate-400 leading-relaxed">Math unit test is scheduled for Friday.</p>
                  <p className="text-[10px] text-slate-500 mt-1">Yesterday</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
