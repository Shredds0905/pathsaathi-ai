import { useState } from "react";
import {
  Bell, Shield, ChevronRight, Check, Info, Smartphone,
  Palette, Languages,
} from "lucide-react";
import { getSettings, saveSettings } from "../lib/store";

const CARD = { background: "hsl(222 47% 9%)", borderColor: "hsl(222 47% 14%)" };

type ToggleProps = {
  label: string;
  description: string;
  value: boolean;
  onChange: () => void;
  disabled?: boolean;
};

function Toggle({ label, description, value, onChange, disabled }: ToggleProps) {
  return (
    <div className={`flex items-center justify-between py-3.5 border-b last:border-0 ${disabled ? "opacity-50 pointer-events-none" : ""}`} style={{ borderColor: "hsl(222 47% 14%)" }}>
      <div className="flex-1 pr-4">
        <p className="text-sm font-medium text-white">{label}</p>
        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{description}</p>
      </div>
      <button
        onClick={onChange}
        className={`relative w-11 h-6 rounded-full transition-all duration-300 shrink-0 ${value ? "bg-blue-600" : "bg-slate-700 hover:bg-slate-600"}`}
        role="switch"
        aria-checked={value}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${value ? "translate-x-5" : "translate-x-0"}`}
        />
      </button>
    </div>
  );
}

type SectionProps = { icon: any; title: string; description: string; children: React.ReactNode };
function Section({ icon: Icon, title, description, children }: SectionProps) {
  return (
    <div className="rounded-2xl border p-5" style={CARD}>
      <div className="flex items-start gap-3 mb-4 pb-4 border-b" style={{ borderColor: "hsl(222 47% 14%)" }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center border shrink-0" style={{ background: "rgba(59,130,246,0.1)", borderColor: "rgba(59,130,246,0.2)" }}>
          <Icon className="w-4.5 h-4.5 text-blue-400" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-white">{title}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}


export default function Settings() {
  const initialSettings = getSettings();
  
  const [notifs, setNotifs] = useState(initialSettings.notifications);
  const [prefs, setPrefs] = useState(initialSettings.preferences);
  const [language, setLanguage] = useState(initialSettings.language);
  const [fontSize, setFontSize] = useState(initialSettings.fontSize);
  const [saved, setSaved] = useState(false);

  const toggle = (state: any, setState: any) => (key: string) =>
    setState((s: any) => ({ ...s, [key]: !s[key] }));

  const handleSave = () => {
    saveSettings({
      notifications: notifs,
      preferences: prefs,
      language,
      fontSize,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const langs = ["English", "Hindi", "Tamil", "Telugu", "Bengali", "Marathi", "Gujarati", "Kannada"];
  const fontSizes = ["Small", "Medium", "Large"];

  return (
    <div className="p-6 space-y-5 max-w-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Settings ⚙️</h2>
          <p className="text-slate-400 text-sm mt-0.5">Customize your PathSaathi AI experience</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 text-green-400 text-sm font-medium animate-in fade-in">
            <Check className="w-4 h-4" /> Saved!
          </div>
        )}
      </div>

      {/* Notifications */}
      <Section icon={Bell} title="Notifications" description="Control what alerts and reminders you receive">
        <Toggle label="Daily Learning Reminder" description="A reminder to study every day at your preferred time" value={notifs.daily} onChange={toggle(notifs, setNotifs)("daily")} />
        <Toggle label="Streak Alerts" description="Be notified when your learning streak is at risk of breaking" value={notifs.streak} onChange={toggle(notifs, setNotifs)("streak")} />
        <Toggle label="Weekly Progress Report" description="A weekly summary of your learning progress" value={notifs.weekly} onChange={toggle(notifs, setNotifs)("weekly")} />
        <Toggle label="New Course Alerts" description="Get notified when new courses matching your interests are added" value={notifs.newCourse} onChange={toggle(notifs, setNotifs)("newCourse")} />
        <Toggle label="Achievement Unlocked" description="Celebrate when you earn new badges and milestones" value={notifs.achievements} onChange={toggle(notifs, setNotifs)("achievements")} />
        <Toggle label="AI Mentor Messages" description="Follow-up messages and insights from your AI Mentor" value={notifs.ai} onChange={toggle(notifs, setNotifs)("ai")} />
      </Section>

      {/* Appearance */}
      <Section icon={Palette} title="Appearance" description="Customize how the app looks and feels">
        <Toggle label="Dark Mode" description="Use dark theme (recommended for eye comfort and battery saving)" value={prefs.darkMode} onChange={toggle(prefs, setPrefs)("darkMode")} disabled />
        <Toggle label="Smooth Animations" description="Enable transitions and micro-animations throughout the app" value={prefs.animations} onChange={toggle(prefs, setPrefs)("animations")} />
        <Toggle label="Compact Mode" description="Show more content with smaller spacing and denser layouts" value={prefs.compact} onChange={toggle(prefs, setPrefs)("compact")} />

        <div className="py-3.5">
          <p className="text-sm font-medium text-white mb-1">Font Size</p>
          <p className="text-xs text-slate-500 mb-3">Adjust text size for better readability</p>
          <div className="flex gap-2">
            {fontSizes.map((size) => (
              <button
                key={size}
                onClick={() => setFontSize(size)}
                className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${
                  fontSize === size ? "bg-blue-600/20 border-blue-500/50 text-blue-300" : "text-slate-400 hover:text-slate-200 hover:border-slate-600"
                }`}
                style={fontSize !== size ? { background: "hsl(222 47% 12%)", borderColor: "hsl(222 47% 18%)" } : {}}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </Section>

      {/* Language */}
      <Section icon={Languages} title="Language & Region" description="Choose your preferred content and interface language">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {langs.map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`py-2.5 rounded-xl text-xs font-medium border transition-all flex items-center justify-between px-3 ${
                language === lang ? "bg-blue-500/15 border-blue-500/50 text-blue-300" : "text-slate-400 hover:text-slate-200 hover:border-slate-600"
              }`}
              style={language !== lang ? { background: "hsl(222 47% 11%)", borderColor: "hsl(222 47% 17%)" } : {}}
            >
              {lang}
              {language === lang && <Check className="w-3 h-3" />}
            </button>
          ))}
        </div>
      </Section>

      {/* Preferences */}
      <Section icon={Smartphone} title="App Preferences" description="Control data usage and offline features">
        <Toggle label="Sound Effects" description="Play sounds for achievements, notifications, and actions" value={prefs.sounds} onChange={toggle(prefs, setPrefs)("sounds")} />
        <Toggle label="Offline Mode" description="Cache lessons for studying without an internet connection" value={prefs.offline} onChange={toggle(prefs, setPrefs)("offline")} />
      </Section>

      {/* Privacy & Security */}
      <Section icon={Shield} title="Privacy & Security" description="Manage your account security and data">
        <div className="space-y-2">
          {[
            { label: "Change Password", desc: "Update your account password" },
            { label: "Download My Data", desc: "Export all your learning data" },
            { label: "Privacy Policy", desc: "Read how we use your data" },
          ].map((item) => (
            <button
              key={item.label}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-all hover:border-slate-600 group"
              style={{ background: "hsl(222 47% 11%)", borderColor: "hsl(222 47% 17%)" }}
            >
              <div>
                <p className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">{item.label}</p>
                <p className="text-xs text-slate-600 mt-0.5">{item.desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors" />
            </button>
          ))}
          <button
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-all hover:border-red-500/40 group"
            style={{ background: "rgba(239,68,68,0.05)", borderColor: "rgba(239,68,68,0.15)" }}
          >
            <div>
              <p className="text-sm font-medium text-red-400">Delete Account</p>
              <p className="text-xs text-red-400/50 mt-0.5">Permanently delete your account and all data</p>
            </div>
            <ChevronRight className="w-4 h-4 text-red-500/40" />
          </button>
        </div>
      </Section>

      {/* About */}
      <Section icon={Info} title="About PathSaathi AI" description="App information and credits">
        <div className="space-y-0">
          {[
            ["App Version", "1.0.0 (Build 42)"],
            ["Built for", "VIDYA Hackathon 2025"],
            ["AI Powered by", "Google Gemini 2.0 Flash"],
            ["Framework", "React 19 + Vite + TypeScript"],
            ["Backend", "Node.js + Express + Prisma"],
            ["Target Users", "Underserved learners across India"],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between items-center py-2.5 border-b last:border-0 text-sm" style={{ borderColor: "hsl(222 47% 14%)" }}>
              <span className="text-slate-500">{label}</span>
              <span className="text-slate-300 font-medium text-right">{value}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Save */}
      <div className="flex gap-3">
        <button
          onClick={handleSave}
          className="flex-1 py-3 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-lg"
        >
          {saved ? <><Check className="w-4 h-4 inline mr-2" />Saved Successfully!</> : "Save All Settings"}
        </button>
        <button
          className="px-6 py-3 rounded-xl text-sm font-medium border text-slate-400 hover:text-white hover:border-slate-600 transition-all"
          style={{ background: "hsl(222 47% 10%)", borderColor: "hsl(222 47% 16%)" }}
        >
          Reset Defaults
        </button>
      </div>
    </div>
  );
}
