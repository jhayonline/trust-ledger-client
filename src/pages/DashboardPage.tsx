import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Users, DollarSign, Shield, RefreshCw } from "lucide-react";
import { useDashboardStats } from "../hooks/useQueries";
import { useTheme } from "../context/ThemeContext";
import { useQueryClient } from "@tanstack/react-query";
import MetricCard from "../components/dashboard/MetricCard";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import ActiveGroups from "../components/dashboard/ActiveGroups";
import TopContributors from "../components/dashboard/TopContributors";
import ContributionsChart from "../components/dashboard/ContributionsChart";
import UssdSimulator from "../components/ussd/UssdSimulator";
import Modal from "../components/ui/Modal";
import { CardSkeleton } from "../components/ui/Skeleton";

export default function DashboardPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { data: stats, isLoading } = useDashboardStats();
  const queryClient = useQueryClient();
  const [trustModalOpen, setTrustModalOpen] = useState(false);
  const [isPolling, setIsPolling] = useState(false);

  const pollStats = useCallback(async () => {
    setIsPolling(true);
    await queryClient.invalidateQueries({ queryKey: ["dashboard", "stats"] });
    setTimeout(() => setIsPolling(false), 1000);
  }, [queryClient]);

  useEffect(() => {
    const interval = setInterval(pollStats, 15000);
    return () => clearInterval(interval);
  }, [pollStats]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Dashboard
          </h1>
          <p
            className={`text-sm mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}
          >
            Overview of your susu groups and contributions
          </p>
        </div>
        <button
          onClick={pollStats}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            isDark
              ? "bg-white/5 text-gray-400 hover:bg-white/10"
              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          <RefreshCw className={`w-3 h-3 ${isPolling ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Total Groups"
            value={String(stats?.totalGroups ?? 0)}
            icon={<Users className="w-5 h-5 text-emerald-400" />}
            trend="+2 this month"
          />
          <MetricCard
            title="Total Members"
            value={String(stats?.totalMembers ?? 0)}
            icon={<Users className="w-5 h-5 text-blue-400" />}
            trend="+8 this month"
          />
          <MetricCard
            title="Total Contributions"
            value={`GHS ${(stats?.totalContributions ?? 0).toLocaleString()}`}
            icon={<DollarSign className="w-5 h-5 text-yellow-400" />}
            trend="+12% from last month"
          />
          <div
            onClick={() => setTrustModalOpen(true)}
            className="cursor-pointer"
          >
            <MetricCard
              title="Avg Trust Score"
              value={`${stats?.averageTrustScore ?? 0}%`}
              icon={<Shield className="w-5 h-5 text-purple-400" />}
              trend="Improving"
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <ContributionsChart />
          <RecentTransactions />
        </div>

        <div className="space-y-6">
          <UssdSimulator />
          <ActiveGroups />
          <TopContributors />
        </div>
      </div>

      {/* Trust Score Modal */}
      <Modal
        isOpen={trustModalOpen}
        onClose={() => setTrustModalOpen(false)}
        title="Trust Score Breakdown"
      >
        <div className="space-y-4">
          <div
            className={`text-center p-4 rounded-lg ${isDark ? "bg-white/5" : "bg-gray-50"}`}
          >
            <p
              className={`text-xs uppercase font-medium ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Current Average
            </p>
            <p
              className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              {stats?.averageTrustScore ?? 0}%
            </p>
          </div>

          <div>
            <p
              className={`text-xs uppercase font-medium mb-2 ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Breakdown by Group
            </p>
            <div className="space-y-2">
              {stats?.trustBreakdown.map((item) => (
                <div
                  key={item.groupName}
                  className="flex items-center justify-between"
                >
                  <span
                    className={`text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}
                  >
                    {item.groupName}
                  </span>
                  <span
                    className={`text-sm font-bold ${
                      item.score >= 90
                        ? "text-white"
                        : item.score >= 70
                          ? "text-gray-300"
                          : item.score >= 50
                            ? "text-gray-400"
                            : "text-gray-500"
                    }`}
                  >
                    {item.score}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`p-3 rounded-lg text-xs ${isDark ? "bg-white/5 text-gray-400" : "bg-gray-50 text-gray-500"}`}
          >
            <p>
              <strong>Calculation:</strong> (Total on-time contributions / Total
              expected contributions) x 100
            </p>
            <p className="mt-1">
              <strong>On-time</strong> means paid within 24 hours of cycle
              deadline.
            </p>
          </div>

          <Link
            to="/groups"
            onClick={() => setTrustModalOpen(false)}
            className="block text-center text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            View all members by trust score
          </Link>
        </div>
      </Modal>
    </div>
  );
}
