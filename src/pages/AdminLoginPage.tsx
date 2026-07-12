import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { Wallet } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const isDark = theme === "dark";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${isDark ? "bg-black" : "bg-[#f5f5f5]"}`}
    >
      <button
        onClick={toggleTheme}
        className={`fixed top-4 right-4 p-2 rounded-lg transition-colors ${
          isDark
            ? "hover:bg-white/10 text-gray-400"
            : "hover:bg-gray-200 text-gray-600"
        }`}
      >
        {isDark ? (
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        ) : (
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
        )}
      </button>

      <div
        className={`w-full max-w-md rounded-xl p-8 transition-colors duration-300 ${
          isDark
            ? "bg-[#111111] border border-white/10"
            : "bg-white border border-gray-200 shadow-lg"
        }`}
      >
        <div className="flex items-center justify-center gap-3 mb-8">
          <Wallet
            className={`w-8 h-8 ${isDark ? "text-white" : "text-gray-900"}`}
          />
          <h1
            className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}
          >
            TrustLedger
          </h1>
        </div>

        <p
          className={`text-center text-sm mb-6 ${isDark ? "text-gray-400" : "text-gray-500"}`}
        >
          Sign in to your admin dashboard
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@trustledger.com"
              className={`w-full px-4 py-2.5 rounded-lg text-sm transition-colors ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white placeholder-gray-600 focus:border-white/30 focus:ring-1 focus:ring-white/20"
                  : "bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-gray-300 focus:ring-1 focus:ring-gray-200"
              } outline-none`}
              required
            />
          </div>

          <div>
            <label
              className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="admin123"
              className={`w-full px-4 py-2.5 rounded-lg text-sm transition-colors ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white placeholder-gray-600 focus:border-white/30 focus:ring-1 focus:ring-white/20"
                  : "bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-gray-300 focus:ring-1 focus:ring-gray-200"
              } outline-none`}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-all ${
              loading
                ? "opacity-50 cursor-not-allowed"
                : isDark
                  ? "bg-white text-black hover:bg-gray-200 active:bg-gray-300"
                  : "bg-gray-900 text-white hover:bg-gray-800 active:bg-gray-700"
            }`}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p
          className={`text-center text-xs mt-6 ${isDark ? "text-gray-600" : "text-gray-400"}`}
        >
          Demo: admin@trustledger.com / admin123
        </p>
      </div>
    </div>
  );
}
