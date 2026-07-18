import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Auth from "./pages/Auth";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import Mentor from "./pages/Mentor";
import Courses from "./pages/Courses";
import Quizzes from "./pages/Quizzes";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Layout from "./components/layout/Layout";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isLoggedIn = !!sessionStorage.getItem("userRole");
  return isLoggedIn ? <>{children}</> : <Navigate to="/auth" replace />;
}

function App() {
  const isLoggedIn = !!sessionStorage.getItem("userRole");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<Auth />} />
        
        {/* Onboarding is full-screen, no sidebar */}
        <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />

        {/* All other pages share the Layout (sidebar + main) */}
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="courses" element={<Courses />} />
          <Route path="quizzes" element={<Quizzes />} />
          <Route path="mentor" element={<Mentor />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to={sessionStorage.getItem("userRole") ? "/dashboard" : "/auth"} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
