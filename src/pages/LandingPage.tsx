import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import {
  Wallet,
  Users,
  Shield,
  TrendingUp,
  Globe,
  CheckCircle,
  ArrowRight,
  Lock,
  Phone,
  PiggyBank,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react";

export default function LandingPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const features = [
    {
      icon: Shield,
      title: "Trust Scores",
      description:
        "Build your financial identity. Every on-time contribution increases your trust score.",
    },
    {
      icon: PiggyBank,
      title: "Savings Goals",
      description:
        "Create personal savings goals with strict or flexible withdrawal modes.",
    },
    {
      icon: Users,
      title: "Group Management",
      description:
        "Admins can manage multiple groups, members, and contributions from one dashboard.",
    },
    {
      icon: TrendingUp,
      title: "Transaction History",
      description:
        "Full audit trail of every contribution and payout. Complete transparency.",
    },
    {
      icon: Phone,
      title: "USSD Access",
      description:
        "Works on any phone. Dial *713# to join groups, contribute, and check balances.",
    },
    {
      icon: Globe,
      title: "Web Portal",
      description:
        "Full web dashboard for admins and members. Access from any smartphone or computer.",
    },
  ];

  const stats = [
    { value: "80%", label: "Of Ghana's workforce in informal economy" },
    { value: "100%", label: "Transparent transaction history" },
    { value: "24/7", label: "Access to your savings" },
    { value: "Trust", label: "Score based on real behavior" },
  ];

  const steps = [
    {
      number: "01",
      title: "Join or Create a Group",
      description:
        "Join an existing susu group or create your own. Admins can set contribution amounts and frequency.",
    },
    {
      number: "02",
      title: "Contribute Regularly",
      description:
        "Make contributions via USSD or web portal. Track every payment in real-time.",
    },
    {
      number: "03",
      title: "Build Your Trust Score",
      description:
        "Every on-time contribution builds your trust score. Higher scores unlock more benefits.",
    },
    {
      number: "04",
      title: "Receive Payouts",
      description:
        "When the cycle ends, receive your savings directly to your mobile money wallet.",
    },
  ];

  return (
    <div className={`min-h-screen ${isDark ? "bg-black" : "bg-white"}`}>
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 px-4 py-4 ${
          isDark
            ? "bg-black/90 backdrop-blur-sm border-b border-white/10"
            : "bg-white/90 backdrop-blur-sm border-b border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet
              className={`w-8 h-8 ${isDark ? "text-white" : "text-gray-900"}`}
            />
            <span
              className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              TrustLedger
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="px-4 py-2 rounded-lg bg-white text-black hover:bg-gray-200 text-sm font-medium transition-colors"
            >
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1
                className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                Financial Identity for
                <span className="text-white bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent block">
                  Ghana's Informal Economy
                </span>
              </h1>
              <p
                className={`mt-6 text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}
              >
                TrustLedger digitizes susu groups, builds trust scores, and
                creates financial identity for the unbanked. Works on any phone.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/login"
                  className="px-6 py-3 rounded-lg bg-white text-black hover:bg-gray-200 font-semibold transition-colors flex items-center gap-2"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#features"
                  className={`px-6 py-3 rounded-lg border font-medium transition-colors ${
                    isDark
                      ? "border-white/20 text-white hover:bg-white/10"
                      : "border-gray-300 text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  Learn More
                </a>
              </div>
              <div className="mt-8 flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span
                    className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
                  >
                    Works on any phone
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-green-500" />
                  <span
                    className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
                  >
                    Secure & transparent
                  </span>
                </div>
              </div>
            </div>
            <div
              className={`rounded-2xl p-8 border ${isDark ? "bg-[#111111] border-white/10" : "bg-gray-50 border-gray-200"}`}
            >
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <Wallet
                    className={`w-16 h-16 ${isDark ? "text-white" : "text-gray-900"}`}
                  />
                </div>
                <h3
                  className={`text-xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  TrustLedger in Action
                </h3>
                <p
                  className={`text-sm mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}
                >
                  Dial <span className="font-mono text-white">*713#</span> from
                  any phone or use the web portal.
                </p>
                <div className="mt-6 flex gap-3 justify-center">
                  <div
                    className={`px-3 py-1 rounded-full text-xs ${
                      isDark
                        ? "bg-white/10 text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    No smartphone needed
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-xs ${
                      isDark
                        ? "bg-white/10 text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    Real money movement
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        className={`py-16 border-y ${isDark ? "border-white/10" : "border-gray-200"}`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div
                  className={`text-3xl md:text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  {stat.value}
                </div>
                <div
                  className={`text-sm mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className={`text-3xl md:text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Everything You Need to Save Together
            </h2>
            <p
              className={`mt-4 text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}
            >
              TrustLedger brings susu groups into the digital age.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl border transition-all hover:-translate-y-1 ${
                  isDark
                    ? "bg-[#111111] border-white/10 hover:border-white/20"
                    : "bg-white border-gray-200 hover:border-gray-300 shadow-sm"
                }`}
              >
                <feature.icon
                  className={`w-10 h-10 mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
                />
                <h3
                  className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  {feature.title}
                </h3>
                <p
                  className={`text-sm mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        className={`py-20 px-4 ${isDark ? "bg-[#0a0a0a]" : "bg-gray-50"}`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className={`text-3xl md:text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              How It Works
            </h2>
            <p
              className={`mt-4 text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}
            >
              Four simple steps to start saving.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`p-6 rounded-xl border ${
                  isDark
                    ? "bg-[#111111] border-white/10"
                    : "bg-white border-gray-200"
                }`}
              >
                <div
                  className={`text-2xl font-bold mb-3 ${isDark ? "text-gray-600" : "text-gray-300"}`}
                >
                  {step.number}
                </div>
                <h3
                  className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  {step.title}
                </h3>
                <p
                  className={`text-sm mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className={`text-3xl md:text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Ready to Start Saving?
          </h2>
          <p
            className={`mt-4 text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}
          >
            Join TrustLedger today and start building your financial identity.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/login"
              className="px-6 py-3 rounded-lg bg-white text-black hover:bg-gray-200 font-semibold transition-colors"
            >
              Login
            </Link>
            <Link
              to="/member/login"
              className={`px-6 py-3 rounded-lg border font-medium transition-colors ${
                isDark
                  ? "border-white/20 text-white hover:bg-white/10"
                  : "border-gray-300 text-gray-700 hover:bg-gray-100"
              }`}
            >
              Member Login
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`py-8 px-4 border-t ${isDark ? "border-white/10" : "border-gray-200"}`}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Wallet
              className={`w-5 h-5 ${isDark ? "text-gray-500" : "text-gray-400"}`}
            />
            <span
              className={`text-sm font-medium ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              TrustLedger
            </span>
          </div>
          <div
            className={`text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            Built for Ghana's informal economy • 2026
          </div>
          <div className="flex gap-4">
            <a
              href="#"
              className={
                isDark
                  ? "text-gray-500 hover:text-white"
                  : "text-gray-400 hover:text-gray-900"
              }
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#"
              className={
                isDark
                  ? "text-gray-500 hover:text-white"
                  : "text-gray-400 hover:text-gray-900"
              }
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className={
                isDark
                  ? "text-gray-500 hover:text-white"
                  : "text-gray-400 hover:text-gray-900"
              }
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
