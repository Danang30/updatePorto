import type { ReactNode } from "react";
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { LogOut, Search, Sparkles } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "./components/ui/sidebar";
import { AppSidebar } from "./components/ui/layout/Sidebar";

import Header from "./Header";
import Home from "./Home";
import About from "./About";
import Services from "./Services";
import Projects from "./Project";
import Contact from "./Contact";
import Login from "./admin/Login";
import Dashboard from "./admin/Dashboard";
import Profile from "./admin/Profile";
import ProjectsAdmin from "./admin/ProjectsAdmin";
import MessagesAdmin from "./admin/MessagesAdmin";

function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f8fb] text-slate-950">
      <Header />
      <main>
        <Home />
        <About />
        <Services />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

function PrivateRoute({ children }: { children: ReactNode }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AdminLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-100 text-slate-950">
        <AppSidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 px-4 py-3 backdrop-blur-xl md:px-6">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="text-slate-700" />

              <div className="hidden min-w-0 flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 md:flex">
                <Search size={16} className="text-slate-400" />
                <span className="text-sm text-slate-500">Kelola konten portfolio tanpa membedah kode satu per satu.</span>
              </div>

              <div className="ml-auto flex items-center gap-3">
                <div className="hidden items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 sm:flex">
                  <Sparkles size={14} /> Admin aktif
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </div>
          </header>

          <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Login" element={<Navigate to="/login" replace />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/projects-admin"
          element={
            <PrivateRoute>
              <AdminLayout>
                <ProjectsAdmin />
              </AdminLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/messages"
          element={
            <PrivateRoute>
              <AdminLayout>
                <MessagesAdmin />
              </AdminLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <AdminLayout>
                <Profile />
              </AdminLayout>
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
