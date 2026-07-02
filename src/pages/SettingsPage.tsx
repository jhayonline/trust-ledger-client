import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { updateApiBaseUrl } from "../api";
import {
  Sun,
  Moon,
  LogOut,
  Save,
  CheckCircle,
  XCircle,
  Loader2,
} from "lucide-react";

const ENDPOINTS = [
  "POST /api/auth/login",
  "GET /api/groups",
  "GET /api/groups/:id/members",
  "POST /api/groups/:id/payout",
  "GET /api/dashboard/stats",
  "POST /api/ussd",
  "GET /api/transactions",
];

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const { addToast } = useToast();
  const isDark = theme === "dark";
  const [apiUrl, setApiUrl] = useState(
    localStorage.getItem("api_base_url") ||
      import.meta.env.VITE_API_BASE_URL ||
      "http://localhost:5150/api",
  );
  const [saved, setSaved] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<
    "idle" | "testing" | "connected" | "failed"
  >("idle");

  const handleSave = () => {
    localStorage.setItem("api_base_url", apiUrl);
    updateApiBaseUrl(apiUrl);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    addToast("success", "API URL saved successfully");
  };

  const handleTestConnection = async () => {
    setConnectionStatus("testing");
    try {
      const baseUrl = apiUrl.replace(/\/api$/, "").replace(/\/$/, "");
      const res = await fetch(`${baseUrl}/api/health`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        setConnectionStatus("connected");
        addToast("success", "Backend connection successful!");
      } else {
        setConnectionStatus("failed");
        addToast("error", `Backend returned status ${res.status}`);
      }
    } catch {
      setConnectionStatus("failed");
      addToast("info", "Could not reach backend (using mock data instead)");
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1
          className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}
        >
          Settings
        </h1>
        <p
          className={`text-sm mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}
        >
          Configure your dashboard preferences
        </p>
      </div>

      <div
        className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
      >
        <h3
          className={`text-sm font-semibold tracking-tight uppercase mb-4 ${isDark ? "text-gray-400" : "text-gray-500"}`}
        >
          Appearance
        </h3>
        <div className="flex items-center justify-between">
          <div>
            <p
              className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Theme
            </p>
            <p
              className={`text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              {isDark ? "Dark mode is active" : "Light mode is active"}
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isDark
                ? "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200"
            }`}
          >
            {isDark ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
            {isDark ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>

      <div
        className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
      >
        <h3
          className={`text-sm font-semibold tracking-tight uppercase mb-4 ${isDark ? "text-gray-400" : "text-gray-500"}`}
        >
          API Configuration
        </h3>
        <div>
          <label
            className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
          >
            Backend API URL
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              className={`flex-1 px-4 py-2.5 rounded-lg text-sm transition-colors outline-none ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white focus:border-white/30"
                  : "bg-gray-50 border border-gray-200 text-gray-900 focus:border-gray-300"
              }`}
              placeholder="http://localhost:5150/api"
            />
            <div className="flex items-center gap-2">
              {connectionStatus === "connected" && (
                <CheckCircle className="w-5 h-5 text-emerald-400" />
              )}
              {connectionStatus === "failed" && (
                <XCircle className="w-5 h-5 text-red-400" />
              )}
              {connectionStatus === "testing" && (
                <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
              )}
            </div>
          </div>
          <p
            className={`text-xs mt-1.5 ${isDark ? "text-gray-600" : "text-gray-400"}`}
          >
            Points to your Rust Loco backend server
          </p>
        </div>
        <div className="mt-4 flex gap-3">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors"
          >
            <Save className="w-4 h-4" />
            {saved ? "Saved!" : "Save Changes"}
          </button>
          <button
            onClick={handleTestConnection}
            disabled={connectionStatus === "testing"}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isDark
                ? "bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200"
            } disabled:opacity-50`}
          >
            {connectionStatus === "testing" ? "Testing..." : "Test Connection"}
          </button>
        </div>
      </div>

      <div
        className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
      >
        <h3
          className={`text-sm font-semibold tracking-tight uppercase mb-4 ${isDark ? "text-gray-400" : "text-gray-500"}`}
        >
          Your Rust Loco Backend Endpoints
        </h3>
        <div className="space-y-2">
          {ENDPOINTS.map((ep) => {
            const method = ep.split(" ")[0];
            const path = ep.split(" ")[1];
            return (
              <div
                key={ep}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-mono ${
                  isDark ? "bg-white/5" : "bg-gray-50"
                }`}
              >
                <span
                  className={`text-xs font-bold ${
                    method === "POST" ? "text-yellow-400" : "text-blue-400"
                  }`}
                >
                  {method}
                </span>
                <span className={isDark ? "text-gray-300" : "text-gray-700"}>
                  {path}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div
        className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
      >
        <h3
          className={`text-sm font-semibold tracking-tight uppercase mb-4 ${isDark ? "text-gray-400" : "text-gray-500"}`}
        >
          Account
        </h3>
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 text-sm font-medium transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
