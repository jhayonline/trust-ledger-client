import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMemberAuth } from "../../context/MemberAuthContext";
import { useTheme } from "../../context/ThemeContext";
import { useToast } from "../../context/ToastContext";
import { Wallet, Phone, Shield } from "lucide-react";

export default function MemberLoginPage() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { requestOtp, verifyOtp } = useMemberAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const isDark = theme === "dark";

  console.log("MemberLoginPage rendered, step:", step);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Request OTP for phone:", phone);
    setError("");
    setLoading(true);
    try {
      await requestOtp(phone);
      console.log("OTP request successful");
      setStep("otp");
      addToast("success", "OTP sent successfully");
    } catch (err) {
      console.error("OTP request failed:", err);
      setError("Failed to send OTP. Please check your phone number.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Verify OTP for phone:", phone, "code:", otp);
    setError("");
    setLoading(true);
    try {
      await verifyOtp(phone, otp);
      console.log("Verification successful, navigating to dashboard");
      navigate("/member/dashboard");
      addToast("success", "Login successful!");
    } catch (err) {
      console.error("Verification failed:", err);
      setError("Invalid OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 ${isDark ? "bg-black" : "bg-gray-50"}`}
    >
      <div
        className={`w-full max-w-md rounded-xl p-8 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-lg"}`}
      >
        <div className="flex items-center justify-center gap-3 mb-8">
          <Wallet
            className={`w-8 h-8 ${isDark ? "text-white" : "text-gray-900"}`}
          />
          <h1
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            TrustLedger
          </h1>
        </div>

        <p
          className={`text-center text-sm mb-6 ${isDark ? "text-gray-400" : "text-gray-500"}`}
        >
          Member Login
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {error}
          </div>
        )}

        {step === "phone" ? (
          <form onSubmit={handleRequestOtp} className="space-y-4">
            <div>
              <label
                className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
              >
                Phone Number
              </label>
              <div className="relative">
                <Phone
                  className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? "text-gray-600" : "text-gray-400"}`}
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="024XXXXXXX"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-lg text-sm outline-none ${
                    isDark
                      ? "bg-[#1a1a1a] border border-white/10 text-white placeholder-gray-600 focus:border-white/30"
                      : "bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-gray-300"
                  }`}
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-all ${
                loading
                  ? "opacity-50 cursor-not-allowed"
                  : isDark
                    ? "bg-white text-black hover:bg-gray-200"
                    : "bg-gray-900 text-white hover:bg-gray-800"
              }`}
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <label
                className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
              >
                Enter OTP
              </label>
              <div className="relative">
                <Shield
                  className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? "text-gray-600" : "text-gray-400"}`}
                />
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-lg text-sm outline-none ${
                    isDark
                      ? "bg-[#1a1a1a] border border-white/10 text-white placeholder-gray-600 focus:border-white/30"
                      : "bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-gray-300"
                  }`}
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-all ${
                loading
                  ? "opacity-50 cursor-not-allowed"
                  : isDark
                    ? "bg-white text-black hover:bg-gray-200"
                    : "bg-gray-900 text-white hover:bg-gray-800"
              }`}
            >
              {loading ? "Verifying..." : "Verify & Login"}
            </button>
            <button
              type="button"
              onClick={() => setStep("phone")}
              className={`w-full text-sm ${isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-700"}`}
            >
              ← Back to phone number
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
