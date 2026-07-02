import { useState, useEffect } from "react";
import { Menu, Sun, Moon, LogOut } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";
import { useSidebar } from "../../context/SidebarContext";
import { useQueryClient } from "@tanstack/react-query";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { toggle } = useSidebar();
  const queryClient = useQueryClient();
  const isDark = theme === "dark";
  const [time, setTime] = useState(new Date());
  const [isPolling, setIsPolling] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(async () => {
      setIsPolling(true);
      await queryClient.invalidateQueries({ queryKey: ["dashboard", "stats"] });
      setTimeout(() => setIsPolling(false), 1000);
    }, 15000);
    return () => clearInterval(interval);
  }, [queryClient]);

  const formattedTime = time.toLocaleTimeString("en-GH", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <header
      className={`
        sticky top-0 z-30 flex items-center justify-between px-4 lg:px-6 h-16
        ${isDark ? "bg-[#0a0a0a] border-b border-white/10" : "bg-white border-b border-gray-200"}
        transition-colors duration-300
      `}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={toggle}
          className={`lg:hidden p-2 rounded-lg ${isDark ? "hover:bg-white/5 text-gray-400" : "hover:bg-gray-100 text-gray-600"}`}
        >
          <Menu className="w-5 h-5" />
        </button>

        <div
          className="flex items-center gap-2"
          title="Updates every 15 seconds"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isPolling ? "bg-yellow-400" : "bg-emerald-500"}`}
            />
            <span
              className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isPolling ? "bg-yellow-500" : "bg-emerald-400"}`}
            />
          </span>
          <span
            className={`text-xs font-medium ${isPolling ? (isDark ? "text-yellow-400" : "text-yellow-600") : isDark ? "text-emerald-400" : "text-emerald-900"}`}
          >
            {isPolling ? "Syncing" : "Live"}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span
          className={`text-sm font-mono ${isDark ? "text-gray-400" : "text-gray-500"}`}
        >
          {formattedTime}
        </span>

        <span
          className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}
        >
          {user?.name || "Admin"}
        </span>

        <button
          onClick={toggleTheme}
          className={`p-2 rounded-lg transition-colors ${
            isDark
              ? "hover:bg-white/10 text-gray-400 hover:text-white"
              : "hover:bg-gray-100 text-gray-600 hover:text-gray-900"
          }`}
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <button
          onClick={logout}
          className={`p-2 rounded-lg transition-colors ${
            isDark
              ? "hover:bg-white/10 text-gray-400 hover:text-red-400"
              : "hover:bg-gray-100 text-gray-600 hover:text-red-500"
          }`}
          title="Logout"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
