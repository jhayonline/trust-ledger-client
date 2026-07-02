import { useMemberDashboard } from "../../hooks/useQueries";
import { useMemberAuth } from "../../context/MemberAuthContext";
import { useTheme } from "../../context/ThemeContext";
import { Wallet, Users, TrendingUp, Shield } from "lucide-react";
import { Skeleton } from "../../components/ui/Skeleton";

export default function MemberDashboardPage() {
  const { member } = useMemberAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { data: dashboard, isLoading } = useMemberDashboard();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  const stats = {
    totalSavings: dashboard?.total_savings || 0,
    activeGroups: dashboard?.active_groups || 0,
    trustScore: dashboard?.trust_score || 100,
    totalContributions: dashboard?.total_contributions || 0,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1
          className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}
        >
          Welcome back, {member?.name}
        </h1>
        <p
          className={`text-sm mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}
        >
          Here's your savings overview
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <Wallet
              className={`w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-500"}`}
            />
            <span
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Total Savings
            </span>
          </div>
          <p
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            GHS {stats.totalSavings.toLocaleString()}
          </p>
        </div>

        <div
          className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <Users
              className={`w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-500"}`}
            />
            <span
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Active Groups
            </span>
          </div>
          <p
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {stats.activeGroups}
          </p>
        </div>

        <div
          className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp
              className={`w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-500"}`}
            />
            <span
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Contributions
            </span>
          </div>
          <p
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            GHS {stats.totalContributions.toLocaleString()}
          </p>
        </div>

        <div
          className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <Shield
              className={`w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-500"}`}
            />
            <span
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Trust Score
            </span>
          </div>
          <p
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {stats.trustScore}%
          </p>
        </div>
      </div>

      {dashboard?.recent_contributions &&
        dashboard.recent_contributions.length > 0 && (
          <div
            className={`rounded-xl overflow-hidden ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
          >
            <div
              className={`px-6 py-4 border-b ${isDark ? "border-white/10" : "border-gray-200"}`}
            >
              <h3
                className={`text-sm font-semibold tracking-tight uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
              >
                Recent Contributions
              </h3>
            </div>
            <div className="divide-y divide-white/5">
              {dashboard.recent_contributions
                .slice(0, 5)
                .map((contribution) => (
                  <div
                    key={contribution.id}
                    className="px-6 py-4 flex justify-between items-center"
                  >
                    <div>
                      <p
                        className={`text-sm font-medium ${isDark ? "text-white" : "text-gray-900"}`}
                      >
                        {contribution.group_name}
                      </p>
                      <p
                        className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
                      >
                        {new Date(contribution.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
                      >
                        GHS {contribution.amount.toLocaleString()}
                      </p>
                      <span className="text-xs text-yellow-400 capitalize">
                        {contribution.status}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
    </div>
  );
}
