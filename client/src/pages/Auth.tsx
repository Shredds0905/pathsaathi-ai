import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, User, Users, GraduationCap, ArrowRight, BookOpen } from "lucide-react";
import { setRole } from "../lib/store";

export default function Auth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [role, setLocalRole] = useState<"STUDENT" | "PARENT" | "TEACHER">("STUDENT");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name && !isLogin) return; // Name required for signup
    if (!email || !password) return;

    // Save to session storage for dummy auth
    sessionStorage.setItem("userName", isLogin ? (email.split("@")[0] || "User") : name);
    sessionStorage.setItem("userRole", role);
    setRole(role);

    // Redirect to onboarding if new signup, else dashboard
    if (!isLogin && role === "STUDENT") {
      navigate("/onboarding");
    } else {
      navigate("/dashboard");
    }
  };

  const roles = [
    { id: "STUDENT", label: "Student", icon: User, desc: "Learn and track progress" },
    { id: "PARENT", label: "Parent", icon: Users, desc: "Monitor child's growth" },
    { id: "TEACHER", label: "Teacher", icon: GraduationCap, desc: "Manage classes" },
  ] as const;

  return (
    <div className="min-h-screen flex items-center justify-center p-5" style={{ background: "hsl(222 47% 5%)" }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20 mb-4">
            <Sparkles className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Welcome to PathSaathi</h1>
          <p className="text-slate-400 text-sm">Your AI-powered personalized learning companion.</p>
        </div>

        <div className="rounded-2xl border p-6 shadow-2xl backdrop-blur-sm" style={{ background: "rgba(23, 28, 41, 0.7)", borderColor: "hsl(222 47% 12%)" }}>
          
          {/* Role Selector */}
          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 text-center">I am a...</p>
            <div className="grid grid-cols-3 gap-2">
              {roles.map((r) => {
                const isSelected = role === r.id;
                const Icon = r.icon;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setLocalRole(r.id)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                      isSelected
                        ? "bg-blue-500/15 border-blue-500 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                        : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10"
                    }`}
                  >
                    <Icon className="w-5 h-5 mb-1.5" />
                    <span className="text-[10px] font-bold">{r.label}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-center text-xs text-slate-500 mt-2">
              {roles.find(r => r.id === role)?.desc}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Name</label>
                <input
                  type="text"
                  required={!isLogin}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-white border focus:outline-none focus:border-blue-500 transition-colors"
                  style={{ background: "rgba(0,0,0,0.2)", borderColor: "hsl(222 47% 16%)" }}
                  placeholder="John Doe"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl text-sm text-white border focus:outline-none focus:border-blue-500 transition-colors"
                style={{ background: "rgba(0,0,0,0.2)", borderColor: "hsl(222 47% 16%)" }}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl text-sm text-white border focus:outline-none focus:border-blue-500 transition-colors"
                style={{ background: "rgba(0,0,0,0.2)", borderColor: "hsl(222 47% 16%)" }}
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(59,130,246,0.3)] mt-2"
              style={{ background: "linear-gradient(to right, #3b82f6, #6366f1)" }}
            >
              {isLogin ? "Sign In" : "Create Account"} <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-slate-500 mt-6">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="ml-1 text-blue-400 font-semibold hover:text-blue-300 transition-colors"
          >
            {isLogin ? "Sign up here" : "Sign in instead"}
          </button>
        </p>
      </div>
    </div>
  );
}
