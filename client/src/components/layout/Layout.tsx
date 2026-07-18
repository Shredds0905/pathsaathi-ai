import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  BookOpen,
  LayoutDashboard,
  MessageSquare,
  Settings,
  User,
  Sparkles,
  LogOut,
  Flame,
  Trophy,
  Users,
  GraduationCap,
  Zap
} from "lucide-react";

type NavItemProps = { icon: any; label: string; to: string };

const NavItem = ({ icon: Icon, label, to }: NavItemProps) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium group relative ${
        isActive
          ? "bg-blue-500/15 text-blue-300 shadow-sm"
          : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
      }`
    }
  >
    {({ isActive }) => (
      <>
        {isActive && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-blue-400 rounded-r-full" />
        )}
        <Icon className={`w-4.5 h-4.5 shrink-0 transition-colors ${isActive ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300"}`} />
        <span>{label}</span>
      </>
    )}
  </NavLink>
);

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const userName = sessionStorage.getItem("userName") || "Student";
  const userRole = sessionStorage.getItem("userRole") || "STUDENT";
  const initial = userName.charAt(0).toUpperCase();

  const pageTitle: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/courses": "My Courses",
    "/quizzes": "Quizzes & Assessments",
    "/mentor": "AI Mentor",
    "/profile": "Profile",
    "/settings": "Settings",
  };

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/onboarding");
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "hsl(222 47% 6%)" }}>
      {/* Sidebar */}
      <aside
        className="w-56 flex flex-col shrink-0 border-r"
        style={{
          background: "hsl(222 47% 7%)",
          borderColor: "hsl(222 47% 12%)",
        }}
      >
        {/* Logo */}
        <div className="px-4 py-5 border-b" style={{ borderColor: "hsl(222 47% 12%)" }}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-none">PathSaathi</p>
              <p className="text-xs text-blue-400 font-medium mt-0.5">AI Learning</p>
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider px-3 mb-2">Menu</p>
          <NavItem icon={LayoutDashboard} label="Dashboard" to="/dashboard" />
          
          {userRole === "STUDENT" && (
            <>
              <NavItem icon={BookOpen} label="Courses" to="/courses" />
              <NavItem icon={Zap} label="Quizzes" to="/quizzes" />
              <NavItem icon={MessageSquare} label="AI Mentor" to="/mentor" />
            </>
          )}

          {userRole === "PARENT" && (
            <>
              <NavItem icon={BookOpen} label="Child's Progress" to="/courses" />
              <NavItem icon={MessageSquare} label="AI Insights" to="/mentor" />
            </>
          )}

          {userRole === "TEACHER" && (
            <>
              <NavItem icon={Users} label="Students" to="/dashboard" />
              <NavItem icon={GraduationCap} label="Courses" to="/courses" />
              <NavItem icon={Zap} label="Quizzes" to="/quizzes" />
              <NavItem icon={MessageSquare} label="AI Assistant" to="/mentor" />
            </>
          )}

          <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider px-3 mb-2 mt-5">Account</p>
          <NavItem icon={User} label="Profile" to="/profile" />
          <NavItem icon={Settings} label="Settings" to="/settings" />
        </nav>

        {/* Stats strip */}
        <div className="px-3 py-2 border-t" style={{ borderColor: "hsl(222 47% 12%)" }}>
          <div className="flex items-center justify-around py-2 rounded-xl" style={{ background: "hsl(222 47% 10%)" }}>
            <div className="flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-orange-400" />
              <span className="text-xs font-semibold text-white">5d</span>
            </div>
            <div className="w-px h-4" style={{ background: "hsl(222 47% 18%)" }} />
            <div className="flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-yellow-400" />
              <span className="text-xs font-semibold text-white">1.2k XP</span>
            </div>
          </div>
        </div>

        {/* User */}
        <div className="p-3 border-t" style={{ borderColor: "hsl(222 47% 12%)" }}>
          <div
            className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl cursor-pointer group"
            style={{ background: "hsl(222 47% 10%)" }}
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
              {initial}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-semibold truncate">{userName}</p>
              <p className="text-slate-500 text-[10px] capitalize">{userRole.toLowerCase()}</p>
            </div>
            <button
              onClick={handleLogout}
              className="text-slate-600 hover:text-red-400 transition-colors shrink-0"
              title="Sign out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header
          className="h-14 flex items-center justify-between px-6 border-b shrink-0"
          style={{
            background: "hsl(222 47% 7%)",
            borderColor: "hsl(222 47% 12%)",
          }}
        >
          <div>
            <h1 className="text-sm font-semibold text-white">
              {pageTitle[location.pathname] || "PathSaathi AI"}
            </h1>
            <p className="text-xs text-slate-500">
              {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium text-blue-300 border border-blue-500/20" style={{ background: "rgba(59,130,246,0.06)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            AI Active
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto" style={{ background: "hsl(222 47% 6%)" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
