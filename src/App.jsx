import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import {
  BookOpen,
  Home as HomeIcon,
  LayoutDashboard,
  LogIn,
} from "lucide-react";

import Home from "./pages/Home";
// import MeetingDetail from "./pages/MeetingDetail";
// import DailyPractice from "./pages/DailyPractice";
// import Login from "./pages/Login";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-slate-900 font-sans">
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link
              to="/"
              className="font-bold text-xl text-blue-600 flex items-center gap-2"
            >
              <span>Pelatihan OSN SMAN 3 Depok</span>
            </Link>

            <div className="flex gap-6 text-sm font-medium text-gray-600">
              <Link
                to="/daily"
                className="hover:text-blue-600 flex items-center gap-1"
              >
                <LayoutDashboard size={18} /> Daily
              </Link>
              <Link
                to="/login"
                className="hover:text-blue-600 flex items-center gap-1"
              >
                <LogIn size={18} /> Login
              </Link>
            </div>
          </div>
        </nav>

        <main className="max-w-5xl mx-auto p-4 md:p-8">
          <Routes>
            <Route path="/" element={<Home />} />

            {/* <Route path="/pertemuan/:id" element={<MeetingDetail />} />

            <Route path="/daily" element={<DailyPractice />} />
            <Route path="/login" element={<Login />} /> */}

            <Route
              path="*"
              element={
                <div className="text-center py-20">
                  Halaman tidak ditemukan.
                </div>
              }
            />
          </Routes>
        </main>

        <footer className="text-center py-8 text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} matrohmatmath.com - Pelatihan OSN
        </footer>
      </div>
    </Router>
  );
}

export default App;
