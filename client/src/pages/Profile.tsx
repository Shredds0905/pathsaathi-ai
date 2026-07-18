import { useState, useEffect } from "react";
import {
  User, Mail, Phone, MapPin, Globe, Edit3, Save, X,
  BookOpen, Trophy, Flame, Target, Camera, Award,
  TrendingUp, Calendar,
} from "lucide-react";
import {
  totalXP, xpLevel, getStreak, getEnrolled, getCompletedLessons, getGoals
} from "../lib/store";

const CARD = { background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" };
const INPUT = { background: "hsl(222 47% 12%)", borderColor: "hsl(222 47% 18%)" };

const badges = [
  { icon: "🌟", label: "First Steps", desc: "Completed first lesson", earned: true },
  { icon: "📚", label: "Scholar", desc: "Completed 5 lessons", earned: true },
  { icon: "🔥", label: "5-Day Streak", desc: "Studied 5 days in a row", earned: true },
  { icon: "🎯", label: "Goal Setter", desc: "Completed all daily goals", earned: false },
  { icon: "🚀", label: "Fast Learner", desc: "Finished a course in record time", earned: false },
  { icon: "🤖", label: "AI Explorer", desc: "Chatted 10+ times with AI Mentor", earned: false },
];

const activity = [
  { month: "Feb", days: 12 }, { month: "Mar", days: 19 }, { month: "Apr", days: 8 },
  { month: "May", days: 24 }, { month: "Jun", days: 16 }, { month: "Jul", days: 5 },
];

export default function Profile() {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const storedName = sessionStorage.getItem("userName") || "Student";

  const loadProfile = () => ({
    name: storedName,
    email: localStorage.getItem("ps_profile_email") || "learner@pathsaathi.ai",
    phone: localStorage.getItem("ps_profile_phone") || "+91 98765 43210",
    city: localStorage.getItem("ps_profile_city") || "Mumbai, Maharashtra",
    language: localStorage.getItem("ps_profile_language") || "Hindi / English",
    goal: localStorage.getItem("ps_profile_goal") || "Get a job in tech",
    bio: localStorage.getItem("ps_profile_bio") || "First-generation learner on a mission to break into tech. Passionate about building a better future through education and consistent daily learning.",
  });

  const [profile, setProfile] = useState(loadProfile);
  const [draft, setDraft] = useState({ ...profile });

  useEffect(() => {
    const fresh = loadProfile();
    setProfile(fresh);
    setDraft(fresh);
  }, [storedName]);

  const saveProfile = () => {
    setProfile({ ...draft });
    sessionStorage.setItem("userName", draft.name);
    localStorage.setItem("ps_profile_email", draft.email);
    localStorage.setItem("ps_profile_phone", draft.phone);
    localStorage.setItem("ps_profile_city", draft.city);
    localStorage.setItem("ps_profile_language", draft.language);
    localStorage.setItem("ps_profile_goal", draft.goal);
    localStorage.setItem("ps_profile_bio", draft.bio);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const stats = [
    { icon: BookOpen, label: "Courses Enrolled", value: getEnrolled().length.toString(), color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
    { icon: Trophy, label: "XP Earned", value: totalXP().toLocaleString(), color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20" },
    { icon: Flame, label: "Day Streak", value: getStreak().toString(), color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20" },
    { icon: Target, label: "Goals Completed", value: getGoals().filter(g => g.done).length.toString(), color: "text-green-400", bg: "bg-green-500/10 border-green-500/20" },
    { icon: TrendingUp, label: "Lessons Done", value: getCompletedLessons().length.toString(), color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
    { icon: Trophy, label: "Level", value: `Level ${xpLevel()}`, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20" },
  ];

  const fields = [
    { icon: User, label: "Full Name", key: "name" },
    { icon: Mail, label: "Email", key: "email" },
    { icon: Phone, label: "Phone", key: "phone" },
    { icon: MapPin, label: "City", key: "city" },
    { icon: Globe, label: "Language", key: "language" },
    { icon: Target, label: "Primary Goal", key: "goal" },
  ];

  return (
    <div className="p-6 space-y-6 max-w-screen-lg mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">My Profile</h2>
          <p className="text-slate-400 text-sm mt-0.5">Manage your personal information and achievements</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 text-green-400 text-sm font-medium animate-in fade-in">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            Profile saved!
          </div>
        )}
        {!editing ? (
          <button
            onClick={() => { setDraft({ ...profile }); setEditing(true); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border text-slate-300 hover:text-white hover:border-slate-600 transition-all"
            style={{ background: "hsl(222 47% 10%)", borderColor: "hsl(222 47% 16%)" }}
          >
            <Edit3 className="w-4 h-4" /> Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => setEditing(false)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-400 hover:text-white transition-all"
            >
              <X className="w-4 h-4" /> Cancel
            </button>
            <button
              onClick={saveProfile}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all"
            >
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Avatar card */}
        <div className="space-y-4">
          <div className="rounded-2xl border p-6 text-center" style={CARD}>
            <div className="relative inline-block mb-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white shadow-xl mx-auto">
                {profile.name.charAt(0).toUpperCase()}
              </div>
              {editing && (
                <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-blue-600 border-2 border-slate-900 flex items-center justify-center">
                  <Camera className="w-3.5 h-3.5 text-white" />
                </button>
              )}
            </div>
            <h3 className="text-lg font-bold text-white">{profile.name}</h3>
            <p className="text-slate-400 text-xs mt-0.5">{profile.goal}</p>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1.5 w-fit mx-auto">
              🎓 PathSaathi Learner
            </div>

            <div className="mt-5 pt-5 border-t text-left" style={{ borderColor: "hsl(222 47% 14%)" }}>
              {editing ? (
                <textarea
                  value={draft.bio}
                  onChange={(e) => setDraft((d) => ({ ...d, bio: e.target.value }))}
                  rows={4}
                  className="w-full rounded-xl px-3 py-2.5 text-xs text-slate-300 resize-none border focus:outline-none focus:border-blue-500/50 transition-all"
                  style={INPUT}
                />
              ) : (
                <p className="text-slate-400 text-xs leading-relaxed">{profile.bio}</p>
              )}
            </div>
          </div>

          {/* Activity heatmap mini */}
          <div className="rounded-2xl border p-5" style={CARD}>
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-400" /> Monthly Activity
            </h3>
            <div className="space-y-2">
              {activity.map(({ month, days }) => (
                <div key={month} className="flex items-center gap-3 text-xs">
                  <span className="text-slate-500 w-8 shrink-0">{month}</span>
                  <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "hsl(222 47% 14%)" }}>
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500"
                      style={{ width: `${(days / 31) * 100}%` }}
                    />
                  </div>
                  <span className="text-slate-600 w-6 text-right">{days}d</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Info + stats */}
        <div className="lg:col-span-2 space-y-5">
          {/* Info form */}
          <div className="rounded-2xl border p-5" style={CARD}>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <User className="w-4 h-4 text-blue-400" /> Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {fields.map(({ icon: Icon, label, key }) => (
                <div key={key}>
                  <label className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                    <Icon className="w-3 h-3" /> {label}
                  </label>
                  {editing ? (
                    <input
                      type="text"
                      value={(draft as any)[key]}
                      onChange={(e) => setDraft((d) => ({ ...d, [key]: e.target.value }))}
                      className="w-full rounded-xl px-3 py-2.5 text-sm text-white border focus:outline-none focus:border-blue-500/50 transition-all"
                      style={INPUT}
                    />
                  ) : (
                    <div
                      className="rounded-xl px-3 py-2.5 text-sm text-slate-300 border"
                      style={{ background: "hsl(222 47% 11%)", borderColor: "hsl(222 47% 16%)" }}
                    >
                      {(profile as any)[key]}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="rounded-2xl border p-5" style={CARD}>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" /> Learning Statistics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {stats.map(({ icon: Icon, label, value, color, bg }) => (
                <div key={label} className={`rounded-xl border p-3.5 ${bg}`}>
                  <Icon className={`w-5 h-5 ${color} mb-2`} />
                  <p className={`text-xl font-bold ${color}`}>{value}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div className="rounded-2xl border p-5" style={CARD}>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-400" /> Badges & Achievements
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {badges.map((b) => (
                <div
                  key={b.label}
                  className={`rounded-xl border p-3.5 flex items-center gap-3 transition-all ${
                    b.earned ? "border-yellow-500/20 bg-yellow-500/5" : "border-slate-700/50 opacity-40"
                  }`}
                >
                  <span className={`text-2xl ${!b.earned ? "grayscale" : ""}`}>{b.icon}</span>
                  <div>
                    <p className={`text-xs font-bold ${b.earned ? "text-white" : "text-slate-500"}`}>{b.label}</p>
                    <p className="text-[10px] text-slate-600 leading-snug mt-0.5">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
