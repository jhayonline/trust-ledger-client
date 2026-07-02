import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useMemberAuth } from "../../context/MemberAuthContext";
import {
  useTrustScoreHistory,
  useMemberTransactionsSummary,
} from "../../hooks/useQueries";
import {
  User,
  Phone,
  Shield,
  TrendingUp,
  Award,
  Calendar,
  Edit2,
  Save,
  X,
} from "lucide-react";
import { Skeleton } from "../../components/ui/Skeleton";

export default function MemberProfilePage() {
  const { theme } = useTheme();
  const { member } = useMemberAuth();
  const isDark = theme === "dark";

  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(member?.name || "");

  const { data: trustHistory, isLoading: trustLoading } =
    useTrustScoreHistory();
  const { data: transactionSummary, isLoading: summaryLoading } =
    useMemberTransactionsSummary();

  const handleSaveProfile = () => {
    // TODO: Call API to update member name
    console.log("Save profile:", editedName);
    setIsEditing(false);
  };

  if (trustLoading || summaryLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
        <Skeleton className="h-48 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1
          className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}
        >
          My Profile
        </h1>
        <p
          className={`text-sm mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}
        >
          Manage your account and view your progress
        </p>
      </div>

      {/* Profile Card */}
      <div
        className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
      >
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div
              className={`p-4 rounded-full ${isDark ? "bg-white/10" : "bg-gray-100"}`}
            >
              <User
                className={`w-8 h-8 ${isDark ? "text-white" : "text-gray-700"}`}
              />
            </div>
            <div>
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className={`px-3 py-1 rounded-lg text-lg font-semibold outline-none ${
                      isDark
                        ? "bg-[#1a1a1a] border border-white/10 text-white"
                        : "bg-gray-50 border border-gray-200 text-gray-900"
                    }`}
                  />
                  <button
                    onClick={handleSaveProfile}
                    className={`p-1 rounded-lg ${isDark ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
                  >
                    <Save className="w-4 h-4 text-green-400" />
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setEditedName(member?.name || "");
                    }}
                    className={`p-1 rounded-lg ${isDark ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
                  >
                    <X className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h2
                    className={`text-xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
                  >
                    {member?.name}
                  </h2>
                  <button
                    onClick={() => setIsEditing(true)}
                    className={`p-1 rounded-lg ${isDark ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </div>
              )}
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1">
                  <Phone
                    className={`w-3 h-3 ${isDark ? "text-gray-500" : "text-gray-400"}`}
                  />
                  <span
                    className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
                  >
                    {member?.phone}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar
                    className={`w-3 h-3 ${isDark ? "text-gray-500" : "text-gray-400"}`}
                  />
                  <span
                    className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
                  >
                    Member since {new Date().toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2">
              <span
                className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
              >
                Trust Score
              </span>
              <Shield className="w-4 h-4 text-green-400" />
            </div>
            <p
              className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              {trustHistory?.current_score || 100}%
            </p>
          </div>
        </div>
      </div>

      {/* Trust Score History */}
      {trustHistory && trustHistory.history.length > 0 && (
        <div
          className={`rounded-xl overflow-hidden ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <div
            className={`px-6 py-4 border-b ${isDark ? "border-white/10" : "border-gray-200"}`}
          >
            <div className="flex items-center gap-2">
              <TrendingUp
                className={`w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-500"}`}
              />
              <h3
                className={`text-sm font-semibold tracking-tight uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
              >
                Trust Score History
              </h3>
            </div>
          </div>
          <div className="divide-y divide-white/5">
            {trustHistory.history.map((entry, index) => (
              <div key={entry.id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p
                      className={`text-sm font-medium ${isDark ? "text-white" : "text-gray-900"}`}
                    >
                      {entry.reason}
                    </p>
                    <p
                      className={`text-xs mt-1 ${isDark ? "text-gray-500" : "text-gray-400"}`}
                    >
                      {new Date(entry.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-lg font-bold ${entry.score >= 90 ? "text-green-400" : entry.score >= 70 ? "text-yellow-400" : "text-red-400"}`}
                    >
                      {entry.score}%
                    </p>
                    {index < trustHistory.history.length - 1 && (
                      <p
                        className={`text-xs ${entry.score > trustHistory.history[index + 1].score ? "text-green-400" : entry.score < trustHistory.history[index + 1].score ? "text-red-400" : "text-gray-500"}`}
                      >
                        {entry.score > trustHistory.history[index + 1].score
                          ? "+"
                          : ""}
                        {entry.score - trustHistory.history[index + 1].score}%
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div
          className={`p-4 rounded-xl text-center ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200"}`}
        >
          <p
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {trustHistory?.history.length || 0}
          </p>
          <p
            className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            History Records
          </p>
        </div>
        <div
          className={`p-4 rounded-xl text-center ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200"}`}
        >
          <p
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {transactionSummary?.transaction_count || 0}
          </p>
          <p
            className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            Transactions
          </p>
        </div>
        <div
          className={`p-4 rounded-xl text-center ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200"}`}
        >
          <p
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {trustHistory?.on_time_percentage.toFixed(0) || 100}%
          </p>
          <p
            className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            On-time Rate
          </p>
        </div>
      </div>

      {/* Additional Stats from Transaction Summary */}
      {transactionSummary && (
        <div
          className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <h3
            className={`text-sm font-semibold tracking-tight uppercase mb-4 ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            Financial Summary
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span
                className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
              >
                Total Contributions
              </span>
              <span
                className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
              >
                GHS {transactionSummary.total_contributions.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span
                className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
              >
                Total Payouts
              </span>
              <span
                className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
              >
                GHS {transactionSummary.total_payouts.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-white/10">
              <span
                className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}
              >
                Net Savings
              </span>
              <span
                className={`text-sm font-bold ${isDark ? "text-white" : "text-gray-900"}`}
              >
                GHS {transactionSummary.net_savings.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
