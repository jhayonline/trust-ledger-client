import { Outlet, Link, useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useMemberAuth } from "../../context/MemberAuthContext";
import { Wallet, Users, PiggyBank, User, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

export default function MemberLayout() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { member, logout } = useMemberAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/member/login");
  };

  const navItems = [
    { to: "/member/dashboard", label: "Dashboard", icon: Wallet },
    { to: "/member/groups", label: "My Groups", icon: Users },
    { to: "/member/savings", label: "Savings Goals", icon: PiggyBank },
    { to: "/member/profile", label: "Profile", icon: User },
  ];

  return (
    <div className={`min-h-screen ${isDark ? "bg-black" : "bg-gray-50"}`}>
      {/* Mobile menu button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className={`lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg ${
          isDark ? "bg-[#111111] text-white" : "bg-white text-gray-900"
        }`}
      >
        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-full w-64 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 ${isDark ? "bg-[#0a0a0a] border-r border-white/10" : "bg-white border-r border-gray-200"}`}
      >
        <div
          className={`p-6 border-b ${isDark ? "border-white/10" : "border-gray-200"}`}
        >
          <div className="flex items-center gap-2">
            <Wallet
              className={`w-7 h-7 ${isDark ? "text-white" : "text-gray-900"}`}
            />
            <span
              className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              TrustLedger
            </span>
          </div>
          <p
            className={`text-sm mt-2 ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            Welcome, {member?.name}
          </p>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === item.to
                  ? isDark
                    ? "bg-white/10 text-white"
                    : "bg-gray-100 text-gray-900"
                  : isDark
                    ? "text-gray-400 hover:text-white hover:bg-white/5"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div
          className={`absolute bottom-0 w-full p-4 border-t ${isDark ? "border-white/10" : "border-gray-200"}`}
        >
          <button
            onClick={handleLogout}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium w-full transition-colors ${
              isDark
                ? "text-gray-400 hover:text-red-400 hover:bg-white/5"
                : "text-gray-600 hover:text-red-500 hover:bg-gray-50"
            }`}
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className={`lg:ml-64 min-h-screen p-4 lg:p-6`}>
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
