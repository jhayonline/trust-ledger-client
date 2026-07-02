import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useGroups, useTriggerPayout } from "../hooks/useQueries";
import { useToast } from "../context/ToastContext";
import Modal from "../components/ui/Modal";
import { Users, Calendar, DollarSign, BarChart3, Zap, Eye } from "lucide-react";
import { EmptyState } from "../components/ui/EmptyState";

export default function GroupsPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { data: groups, isLoading } = useGroups();
  const payout = useTriggerPayout();
  const { addToast } = useToast();
  const [payoutModalGroup, setPayoutModalGroup] = useState<{
    id: string;
    name: string;
    total: number;
    members: number;
  } | null>(null);

  const handlePayout = async () => {
    if (!payoutModalGroup) return;
    try {
      const result = await payout.mutateAsync(payoutModalGroup.id);
      setPayoutModalGroup(null);
      addToast(
        "success",
        `Payout initiated for ${payoutModalGroup.name}! Transaction ID: ${result.transactionId}`,
      );
    } catch {
      addToast("error", "Payout failed. Please try again.");
    }
  };

  const canPayout = (nextPayoutDate: string) =>
    new Date(nextPayoutDate) <= new Date();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Groups
          </h1>
          <p
            className={`text-sm mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}
          >
            Manage your susu groups
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`rounded-xl p-6 animate-pulse ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200"}`}
            >
              <div
                className={`h-5 w-32 rounded mb-4 ${isDark ? "bg-white/10" : "bg-gray-200"}`}
              />
              <div
                className={`h-4 w-48 rounded mb-2 ${isDark ? "bg-white/5" : "bg-gray-100"}`}
              />
              <div
                className={`h-4 w-24 rounded ${isDark ? "bg-white/5" : "bg-gray-100"}`}
              />
            </div>
          ))}
        </div>
      ) : !groups?.length ? (
        <EmptyState message="No groups yet" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map((group) => (
            <div
              key={group.id}
              className={`rounded-xl overflow-hidden transition-all duration-200 ${
                isDark
                  ? "bg-[#111111] border border-white/10 hover:border-white/20"
                  : "bg-white border border-gray-200 hover:border-gray-300 hover:shadow-md shadow-sm"
              }`}
            >
              <Link to={`/groups/${group.id}`} className="block p-6">
                <div className="flex items-start justify-between">
                  <h3
                    className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
                  >
                    {group.name}
                  </h3>
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-mono ${isDark ? "bg-white/10 text-gray-400" : "bg-gray-100 text-gray-500"}`}
                  >
                    {group.code}
                  </span>
                </div>
                <p
                  className={`text-sm mt-1 ${isDark ? "text-gray-500" : "text-gray-400"}`}
                >
                  {group.description}
                </p>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <Users
                      className={`w-4 h-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}
                    />
                    <span
                      className={`text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}
                    >
                      {group.memberCount} members
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign
                      className={`w-4 h-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}
                    />
                    <span
                      className={`text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}
                    >
                      GHS {group.totalContributed.toLocaleString()} contributed
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar
                      className={`w-4 h-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}
                    />
                    <span
                      className={`text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}
                    >
                      Payout:{" "}
                      {new Date(group.nextPayoutDate).toLocaleDateString(
                        "en-GB",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        },
                      )}
                    </span>
                  </div>
                </div>

                <div
                  className={`mt-4 pt-3 border-t ${isDark ? "border-white/10" : "border-gray-100"}`}
                >
                  <span
                    className={`text-xs font-medium uppercase ${isDark ? "text-white" : "text-gray-700"}`}
                  >
                    {group.frequency} contributions of GHS{" "}
                    {group.contributionAmount}
                  </span>
                </div>
              </Link>

              <div
                className={`px-6 py-3 border-t flex items-center gap-2 ${isDark ? "border-white/10" : "border-gray-100"}`}
              >
                <Link
                  to={`/groups/${group.id}?tab=members`}
                  title="View Members"
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    isDark
                      ? "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                      : "bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  Members
                </Link>
                <Link
                  to={`/groups/${group.id}?tab=contributions`}
                  title="View Contributions"
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    isDark
                      ? "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                      : "bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  Contributions
                </Link>
                {canPayout(group.nextPayoutDate) && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setPayoutModalGroup({
                        id: group.id,
                        name: group.name,
                        total: group.totalContributed,
                        members: group.memberCount,
                      });
                    }}
                    title="Quick Payout"
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/10 text-white hover:bg-white/20"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    Payout
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Payout Modal */}
      <Modal
        isOpen={!!payoutModalGroup}
        onClose={() => setPayoutModalGroup(null)}
        title="Confirm Group Payout"
      >
        <div className="space-y-4">
          <p
            className={`text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}
          >
            Release{" "}
            <span className="font-bold text-white">
              GHS {payoutModalGroup?.total.toLocaleString()}
            </span>{" "}
            to{" "}
            <span className="font-bold text-white">
              {payoutModalGroup?.members}
            </span>{" "}
            members of{" "}
            <span className="font-bold text-white">
              {payoutModalGroup?.name}
            </span>
            ?
          </p>
          <p className={`text-xs ${isDark ? "text-red-400" : "text-red-500"}`}>
            This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => setPayoutModalGroup(null)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isDark
                  ? "bg-white/5 text-gray-400 hover:bg-white/10"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Cancel
            </button>
            <button
              onClick={handlePayout}
              disabled={payout.isPending}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors disabled:opacity-50"
            >
              {payout.isPending ? "Processing..." : "Confirm Payout"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
