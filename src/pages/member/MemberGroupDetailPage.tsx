import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useMemberAuth } from "../../context/MemberAuthContext";
import { useToast } from "../../context/ToastContext";
import { useMemberGroup, useMemberContribute } from "../../hooks/useQueries";
import { Skeleton } from "../../components/ui/Skeleton";
import {
  ArrowLeft,
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  Clock,
  Send,
  Shield,
} from "lucide-react";

export default function MemberGroupDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { member } = useMemberAuth();
  const { addToast } = useToast();
  const isDark = theme === "dark";

  const groupId = parseInt(id || "0");
  const { data: group, isLoading, refetch } = useMemberGroup(groupId);

  const [contributeAmount, setContributeAmount] = useState("");
  const [showContributeModal, setShowContributeModal] = useState(false);
  const [contributing, setContributing] = useState(false);

  const getMyTurnStatus = () => {
    if (!group) return "";
    if (
      group.my_turn ===
      group.members.find((m) => m.id === parseInt(member?.id || "0"))
        ?.turn_position
    ) {
      return "It's your turn to receive the payout!";
    }
    const myPosition = group.my_turn;
    if (myPosition) {
      const turnsAway =
        myPosition -
        (group.members.find((m) => m.turn_position === group.my_turn)
          ?.turn_position || 0);
      if (turnsAway === 1) {
        return "You're next in line for payout!";
      }
      return `${Math.abs(turnsAway)} turns until your payout`;
    }
    return "";
  };

  const contribute = useMemberContribute();

  const handleContribute = async () => {
    const amount = parseFloat(contributeAmount);
    if (isNaN(amount) || amount <= 0) {
      addToast("error", "Please enter a valid amount");
      return;
    }

    setContributing(true);
    try {
      const result = await contribute.mutateAsync({
        groupId: groupId,
        amount: amount,
      });

      addToast("success", result.message);
      setShowContributeModal(false);
      setContributeAmount("");
      // Refetch data
      refetch();
    } catch (error: any) {
      addToast("error", error.message || "Contribution failed");
    } finally {
      setContributing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  if (!group) {
    return (
      <div className="text-center py-12 text-gray-500">Group not found</div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("/member/groups")}
          className={`p-2 rounded-lg transition-colors ${
            isDark
              ? "hover:bg-white/10 text-gray-400"
              : "hover:bg-gray-100 text-gray-600"
          }`}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1
            className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {group.name}
          </h1>
          <p
            className={`text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            Code: {group.code}
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div
          className={`rounded-xl p-4 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200"}`}
        >
          <div className="flex items-center gap-2 mb-1">
            <Users
              className={`w-4 h-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}
            />
            <span
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Members
            </span>
          </div>
          <p
            className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {group.member_count}
          </p>
        </div>

        <div
          className={`rounded-xl p-4 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200"}`}
        >
          <div className="flex items-center gap-2 mb-1">
            <DollarSign
              className={`w-4 h-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}
            />
            <span
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Cycle Amount
            </span>
          </div>
          <p
            className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            GHS {group.contribution_amount}
          </p>
        </div>

        <div
          className={`rounded-xl p-4 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200"}`}
        >
          <div className="flex items-center gap-2 mb-1">
            <Calendar
              className={`w-4 h-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}
            />
            <span
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Frequency
            </span>
          </div>
          <p
            className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {group.frequency}
          </p>
        </div>

        <div
          className={`rounded-xl p-4 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200"}`}
        >
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp
              className={`w-4 h-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}
            />
            <span
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              My Savings
            </span>
          </div>
          <p
            className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            GHS {group.total_my_contributions.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Turn Status Banner */}
      <div
        className={`rounded-xl p-4 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200"}`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`p-2 rounded-full ${isDark ? "bg-white/10" : "bg-gray-100"}`}
          >
            <Clock
              className={`w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-500"}`}
            />
          </div>
          <div>
            <p
              className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
            >
              {getMyTurnStatus()}
            </p>
            <p
              className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Your turn position: {group.my_turn || "Not in rotation"}
            </p>
          </div>
        </div>
      </div>

      {/* Contribute Button */}
      <button
        onClick={() => setShowContributeModal(true)}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all bg-white text-black hover:bg-gray-200"
      >
        <Send className="w-4 h-4" />
        Make Contribution
      </button>

      {/* Members List */}
      <div
        className={`rounded-xl overflow-hidden ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
      >
        <div
          className={`px-6 py-4 border-b ${isDark ? "border-white/10" : "border-gray-200"}`}
        >
          <h3
            className={`text-sm font-semibold tracking-tight uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            Members ({group.members.length})
          </h3>
        </div>
        <div className="divide-y divide-white/5">
          {group.members.map((m) => (
            <div key={m.id} className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <p
                    className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
                  >
                    {m.name}
                    {String(m.id) === member?.id && (
                      <span
                        className={`ml-2 text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
                      >
                        (You)
                      </span>
                    )}
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    <span
                      className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
                    >
                      Turn #{m.turn_position}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Shield
                    className={`w-4 h-4 ${m.trust_score >= 90 ? "text-green-400" : m.trust_score >= 70 ? "text-yellow-400" : "text-red-400"}`}
                  />
                  <span
                    className={`text-sm font-medium ${m.trust_score >= 90 ? "text-green-400" : m.trust_score >= 70 ? "text-yellow-400" : "text-red-400"}`}
                  >
                    {m.trust_score}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contribution History */}
      {group.my_contributions.length > 0 && (
        <div
          className={`rounded-xl overflow-hidden ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <div
            className={`px-6 py-4 border-b ${isDark ? "border-white/10" : "border-gray-200"}`}
          >
            <h3
              className={`text-sm font-semibold tracking-tight uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              My Contribution History
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className={isDark ? "text-gray-500" : "text-gray-400"}>
                  <th className="text-left px-6 py-3 font-medium">Date</th>
                  <th className="text-right px-6 py-3 font-medium">Amount</th>
                  <th className="text-center px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {group.my_contributions.map((c) => (
                  <tr
                    key={c.id}
                    className={`border-t ${isDark ? "border-white/5" : "border-gray-100"}`}
                  >
                    <td
                      className={`px-6 py-3 ${isDark ? "text-gray-400" : "text-gray-500"}`}
                    >
                      {new Date(c.date).toLocaleDateString()}
                    </td>
                    <td
                      className={`px-6 py-3 text-right ${isDark ? "text-white" : "text-gray-900"}`}
                    >
                      GHS {c.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-3 text-center">
                      <span className="inline-flex px-2 py-0.5 rounded text-xs font-medium bg-yellow-900/30 text-yellow-400 capitalize">
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Contribute Modal */}
      {showContributeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div
            className={`relative w-full max-w-md rounded-xl p-6 ${isDark ? "bg-[#1a1a1a] border border-white/10" : "bg-white border border-gray-200"}`}
          >
            <h2
              className={`text-lg font-semibold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Make Contribution
            </h2>
            <div className="space-y-4">
              <div>
                <label
                  className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
                >
                  Amount (GHS)
                </label>
                <input
                  type="number"
                  value={contributeAmount}
                  onChange={(e) => setContributeAmount(e.target.value)}
                  placeholder={`Minimum: GHS ${group.contribution_amount}`}
                  className={`w-full px-4 py-2 rounded-lg text-sm outline-none ${
                    isDark
                      ? "bg-[#1a1a1a] border border-white/10 text-white"
                      : "bg-gray-50 border border-gray-200 text-gray-900"
                  }`}
                />
                <p
                  className={`text-xs mt-1 ${isDark ? "text-gray-600" : "text-gray-400"}`}
                >
                  You will receive a prompt on your phone to complete payment
                </p>
              </div>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setShowContributeModal(false)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isDark
                      ? "bg-white/5 text-gray-400 hover:bg-white/10"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleContribute}
                  disabled={contributing}
                  className="px-4 py-2 rounded-lg bg-white text-black hover:bg-gray-200 text-sm font-semibold transition-colors disabled:opacity-50"
                >
                  {contributing ? "Processing..." : "Confirm Payment"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
