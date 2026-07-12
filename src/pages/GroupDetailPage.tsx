import { useState, useMemo } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import {
  useGroup,
  useGroupMembers,
  useGroupContributions,
  useTriggerPayout,
  useGroupTransactions,
} from "../hooks/useQueries";
import { useToast } from "../context/ToastContext";
import TrustScoreBadge from "../components/ui/TrustScoreBadge";
import { StatusBadge } from "../components/ui/StatusBadge";
import Modal from "../components/ui/Modal";
import {
  ArrowLeft,
  DollarSign,
  Users,
  Calendar,
  Zap,
  UserPlus,
  CreditCard,
  Trash2,
  Info,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { groupsApi } from "../api";

type Tab = "members" | "contributions";

export default function GroupDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTab = (searchParams.get("tab") as Tab) || "members";
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { data: group, isLoading: groupLoading } = useGroup(id || "");
  const {
    data: members,
    isLoading: membersLoading,
    refetch,
  } = useGroupMembers(id || "");
  const { data: contributions, isLoading: contributionsLoading } =
    useGroupContributions(id || "");
  const { data: transactions } = useGroupTransactions(id || "");
  const payout = useTriggerPayout();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState<Tab>(initialTab);
  const [payoutModalOpen, setPayoutModalOpen] = useState(false);
  const [addMemberModalOpen, setAddMemberModalOpen] = useState(false);
  const [contributionModalOpen, setContributionModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [newPhone, setNewPhone] = useState("");
  const [contributionAmount, setContributionAmount] = useState("");
  const [tooltipMemberId, setTooltipMemberId] = useState<string | null>(null);
  const [newName, setNewName] = useState("");

  const chartData = useMemo(() => {
    if (!contributions) return [];
    const byDate: Record<string, number> = {};
    contributions.forEach((c) => {
      const key = new Date(c.date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      });
      byDate[key] = (byDate[key] || 0) + c.amount;
    });
    return Object.entries(byDate)
      .map(([date, amount]) => ({ date, amount }))
      .reverse();
  }, [contributions]);

  const canPayout = group
    ? new Date(group.nextPayoutDate) <= new Date()
    : false;

  const handlePayout = async () => {
    if (!group) return;
    try {
      const result = await payout.mutateAsync(group.id);
      setPayoutModalOpen(false);
      addToast(
        "success",
        `Payout initiated! Transaction ID: ${result.transactionId}`,
      );
    } catch {
      addToast("error", "Payout failed. Please try again.");
    }
  };

  const handleAddMember = async () => {
    if (!newPhone.trim() || !newName.trim()) {
      addToast("error", "Please enter both name and phone");
      return;
    }

    try {
      await groupsApi.addMember(group.id, {
        name: newName.trim(),
        phone: newPhone.trim(),
      });
      addToast("success", `Member added successfully!`);
      setAddMemberModalOpen(false);
      setNewPhone("");
      setNewName("");
      refetch();
    } catch (error: any) {
      addToast("error", error.message || "Failed to add member");
    }
  };

  const handleDeleteMember = async (memberId: string, memberName: string) => {
    if (
      !confirm(`Are you sure you want to remove ${memberName} from this group?`)
    )
      return;

    try {
      await groupsApi.deleteMember(memberId);
      addToast("success", `Removed ${memberName} from group`);
      // Refresh members list
      window.location.reload();
    } catch (error: any) {
      addToast("error", error.message || "Failed to remove member");
    }
  };

  if (groupLoading || membersLoading) {
    return (
      <div className="space-y-4">
        <div
          className={`h-8 w-32 rounded animate-pulse ${isDark ? "bg-white/10" : "bg-gray-200"}`}
        />
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-24 rounded-xl animate-pulse ${isDark ? "bg-[#111111]" : "bg-white"}`}
            />
          ))}
        </div>
        <div
          className={`h-96 rounded-xl animate-pulse ${isDark ? "bg-[#111111]" : "bg-white"}`}
        />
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
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("/groups")}
          className={`p-2 rounded-lg transition-colors ${
            isDark
              ? "hover:bg-white/10 text-gray-400"
              : "hover:bg-gray-100 text-gray-600"
          }`}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1
              className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}
            >
              {group.name}
            </h1>
            <span
              className={`px-2 py-0.5 rounded text-xs font-mono ${isDark ? "bg-white/10 text-gray-400" : "bg-gray-100 text-gray-500"}`}
            >
              {group.code}
            </span>
          </div>
          <p
            className={`text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            {group.description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div
          className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <div className="flex items-center gap-2 mb-1">
            <Users
              className={`w-4 h-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}
            />
            <span
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Members
            </span>
          </div>
          <p
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {group.memberCount}
          </p>
        </div>
        <div
          className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <div className="flex items-center gap-2 mb-1">
            <DollarSign
              className={`w-4 h-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}
            />
            <span
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Total Contributed
            </span>
          </div>
          <p
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            GHS {group.totalContributed.toLocaleString()}
          </p>
        </div>
        <div
          className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <div className="flex items-center gap-2 mb-1">
            <Calendar
              className={`w-4 h-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}
            />
            <span
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Next Payout
            </span>
          </div>
          <p
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {new Date(group.nextPayoutDate).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      <button
        onClick={() => setPayoutModalOpen(true)}
        disabled={!canPayout}
        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all ${
          canPayout
            ? "bg-white text-black hover:bg-gray-200 hover:shadow-lg"
            : isDark
              ? "bg-white/5 text-gray-600 cursor-not-allowed border border-white/5"
              : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
        }`}
        title={
          canPayout
            ? "This group is eligible for payout"
            : `Payout available on ${new Date(group.nextPayoutDate).toLocaleDateString("en-GB")}`
        }
      >
        <Zap className="w-4 h-4" />
        {canPayout ? "Trigger Group Payout" : "Payout Not Yet Available"}
      </button>

      <div
        className="flex gap-1 p-1 rounded-lg w-fit"
        style={{ backgroundColor: isDark ? "#1a1a1a" : "#f0f0f0" }}
      >
        <button
          onClick={() => setActiveTab("members")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "members"
              ? isDark
                ? "bg-white/10 text-white"
                : "bg-white text-gray-900 shadow-sm"
              : isDark
                ? "text-gray-500 hover:text-white"
                : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Members
        </button>
        <button
          onClick={() => setActiveTab("contributions")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "contributions"
              ? isDark
                ? "bg-white/10 text-white"
                : "bg-white text-gray-900 shadow-sm"
              : isDark
                ? "text-gray-500 hover:text-white"
                : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Contributions
        </button>
      </div>

      {activeTab === "members" && (
        <div
          className={`rounded-xl overflow-hidden ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <div
            className={`px-6 py-4 border-b ${isDark ? "border-white/10" : "border-gray-200"} flex items-center justify-between`}
          >
            <h3
              className={`text-sm font-semibold tracking-tight uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Members ({members?.length ?? 0})
            </h3>
            <button
              onClick={() => setAddMemberModalOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors"
            >
              <UserPlus className="w-3.5 h-3.5" />
              Add Member
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className={isDark ? "text-gray-500" : "text-gray-400"}>
                  <th className="text-left px-6 py-3 font-medium">Name</th>
                  <th className="text-left px-6 py-3 font-medium">Phone</th>
                  <th className="text-left px-6 py-3 font-medium">Joined</th>
                  <th className="text-center px-6 py-3 font-medium">
                    Trust Score
                  </th>
                  <th className="text-right px-6 py-3 font-medium">
                    Total Contributed
                  </th>
                  <th className="text-center px-6 py-3 font-medium">Status</th>
                  <th className="text-center px-6 py-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {members?.map((m) => (
                  <tr
                    key={m.id}
                    className={`border-t ${isDark ? "border-white/5" : "border-gray-100"}`}
                  >
                    <td
                      className={`px-6 py-3 font-medium ${isDark ? "text-white" : "text-gray-900"}`}
                    >
                      {m.name}
                    </td>
                    <td
                      className={`px-6 py-3 ${isDark ? "text-gray-400" : "text-gray-500"}`}
                    >
                      {m.phone}
                    </td>
                    <td
                      className={`px-6 py-3 ${isDark ? "text-gray-400" : "text-gray-500"}`}
                    >
                      {new Date(m.joinedAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                      })}
                    </td>
                    <td className="px-6 py-3 text-center relative">
                      <div
                        className="inline-block cursor-help"
                        onMouseEnter={() => setTooltipMemberId(m.id)}
                        onMouseLeave={() => setTooltipMemberId(null)}
                      >
                        <TrustScoreBadge score={m.trustScore} />
                        <Info
                          className={`w-3 h-3 inline ml-1 ${isDark ? "text-gray-600" : "text-gray-400"}`}
                        />
                      </div>
                      {tooltipMemberId === m.id && (
                        <div
                          className={`absolute z-50 left-1/2 -translate-x-1/2 mt-2 px-3 py-2 rounded-lg text-xs shadow-xl ${
                            isDark
                              ? "bg-[#2a2a2a] border border-white/10 text-gray-300"
                              : "bg-white border border-gray-200 text-gray-600"
                          }`}
                        >
                          Based on {m.onTimePayments} on-time payments out of{" "}
                          {m.totalPayments} total.
                          {m.lastMissedPayment && (
                            <>
                              {" "}
                              Last missed:{" "}
                              {new Date(m.lastMissedPayment).toLocaleDateString(
                                "en-GB",
                                { day: "2-digit", month: "short" },
                              )}
                            </>
                          )}
                          {!m.lastMissedPayment && " No missed payments!"}
                        </div>
                      )}
                    </td>
                    <td
                      className={`px-6 py-3 text-right ${isDark ? "text-white" : "text-gray-900"}`}
                    >
                      GHS {m.totalContributed.toLocaleString()}
                    </td>
                    <td className="px-6 py-3 text-center">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${
                          m.status === "active"
                            ? "bg-white/10 text-white"
                            : "bg-gray-800/30 text-gray-500"
                        }`}
                      >
                        {m.status}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-center">
                      <button
                        onClick={() => {
                          setSelectedMember({ id: m.id, name: m.name });
                          setContributionModalOpen(true);
                        }}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors ${
                          isDark
                            ? "bg-white/5 text-white hover:bg-white/10"
                            : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                        }`}
                      >
                        <CreditCard className="w-3 h-3" />
                        Record
                      </button>
                    </td>
                    <td className="px-6 py-3 text-center">
                      <button
                        onClick={() => handleDeleteMember(m.id, m.name)}
                        className={`p-1 rounded-lg transition-colors ${
                          isDark
                            ? "hover:bg-red-500/10 text-gray-400 hover:text-red-400"
                            : "hover:bg-red-50 text-gray-400 hover:text-red-500"
                        }`}
                        title="Remove member"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "contributions" && (
        <>
          <div
            className={`rounded-xl overflow-hidden ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
          >
            <div
              className={`px-6 py-4 border-b ${isDark ? "border-white/10" : "border-gray-200"}`}
            >
              <h3
                className={`text-sm font-semibold tracking-tight uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
              >
                Contribution History
              </h3>
            </div>
            {contributionsLoading ? (
              <div className="p-6 space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-8 rounded animate-pulse ${isDark ? "bg-white/5" : "bg-gray-100"}`}
                  />
                ))}
              </div>
            ) : (
              <div className="p-6 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis
                      dataKey="date"
                      tick={{ fill: isDark ? "#888" : "#888", fontSize: 10 }}
                      axisLine={{ stroke: isDark ? "#333" : "#e5e5e5" }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "#888", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isDark ? "#1a1a1a" : "#fff",
                        border: `1px solid ${isDark ? "#333" : "#e5e5e5"}`,
                        borderRadius: "8px",
                        color: isDark ? "#fff" : "#111",
                      }}
                      formatter={(value) => [
                        `GHS ${Number(value).toLocaleString()}`,
                        "Amount",
                      ]}
                    />
                    <Bar
                      dataKey="amount"
                      fill={isDark ? "#ffffff" : "#000000"}
                      radius={[4, 4, 0, 0]}
                      maxBarSize={40}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div
            className={`rounded-xl overflow-hidden ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
          >
            <div
              className={`px-6 py-4 border-b ${isDark ? "border-white/10" : "border-gray-200"}`}
            >
              <h3
                className={`text-sm font-semibold tracking-tight uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
              >
                All Contributions
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className={isDark ? "text-gray-500" : "text-gray-400"}>
                    <th className="text-left px-6 py-3 font-medium">Date</th>
                    <th className="text-left px-6 py-3 font-medium">Member</th>
                    <th className="text-right px-6 py-3 font-medium">Amount</th>
                    <th className="text-center px-6 py-3 font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {contributions?.map((c) => (
                    <tr
                      key={c.id}
                      className={`border-t ${isDark ? "border-white/5" : "border-gray-100"}`}
                    >
                      <td
                        className={`px-6 py-3 ${isDark ? "text-gray-400" : "text-gray-500"}`}
                      >
                        {new Date(c.date).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                      <td
                        className={`px-6 py-3 ${isDark ? "text-white" : "text-gray-900"}`}
                      >
                        {c.memberName}
                      </td>
                      <td
                        className={`px-6 py-3 text-right ${isDark ? "text-white" : "text-gray-900"}`}
                      >
                        GHS {c.amount.toFixed(2)}
                      </td>
                      <td className="px-6 py-3 text-center">
                        <StatusBadge status={c.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div
            className={`rounded-xl overflow-hidden ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
          >
            <div
              className={`px-6 py-4 border-b ${isDark ? "border-white/10" : "border-gray-200"}`}
            >
              <h3
                className={`text-sm font-semibold tracking-tight uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
              >
                Transaction Log
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className={isDark ? "text-gray-500" : "text-gray-400"}>
                    <th className="text-left px-6 py-3 font-medium">Date</th>
                    <th className="text-left px-6 py-3 font-medium">Member</th>
                    <th className="text-right px-6 py-3 font-medium">Amount</th>
                    <th className="text-center px-6 py-3 font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {transactions?.map((txn) => (
                    <tr
                      key={txn.id}
                      className={`border-t ${isDark ? "border-white/5" : "border-gray-100"}`}
                    >
                      <td
                        className={`px-6 py-3 ${isDark ? "text-gray-400" : "text-gray-500"}`}
                      >
                        {new Date(txn.date).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                        })}
                      </td>
                      <td
                        className={`px-6 py-3 ${isDark ? "text-white" : "text-gray-900"}`}
                      >
                        {txn.memberName}
                      </td>
                      <td
                        className={`px-6 py-3 text-right ${isDark ? "text-white" : "text-gray-900"}`}
                      >
                        GHS {txn.amount.toFixed(2)}
                      </td>
                      <td className="px-6 py-3 text-center">
                        <StatusBadge status={txn.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Payout Confirmation Modal */}
      <Modal
        isOpen={payoutModalOpen}
        onClose={() => setPayoutModalOpen(false)}
        title="Confirm Group Payout"
      >
        <div className="space-y-4">
          <p
            className={`text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}
          >
            Release{" "}
            <span className="font-bold text-white">
              GHS {group.totalContributed.toLocaleString()}
            </span>{" "}
            to <span className="font-bold text-white">{group.memberCount}</span>{" "}
            members?
          </p>
          <p className={`text-xs ${isDark ? "text-red-400" : "text-red-500"}`}>
            This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => setPayoutModalOpen(false)}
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
              className="px-4 py-2 rounded-lg bg-white text-black hover:bg-gray-200 text-sm font-semibold transition-colors disabled:opacity-50"
            >
              {payout.isPending ? "Processing..." : "Confirm Payout"}
            </button>
          </div>
        </div>
      </Modal>

      {/* Add Member Modal */}
      <Modal
        isOpen={addMemberModalOpen}
        onClose={() => setAddMemberModalOpen(false)}
        title="Add Member"
      >
        <div className="space-y-4">
          <div>
            <label
              className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Member Name
            </label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g., Ama Mensah"
              className={`w-full px-4 py-2.5 rounded-lg text-sm outline-none ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white placeholder-gray-600 focus:border-white/30"
                  : "bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-gray-300"
              }`}
            />
          </div>
          <div>
            <label
              className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Phone Number
            </label>
            <input
              type="tel"
              value={newPhone}
              onChange={(e) => setNewPhone(e.target.value)}
              placeholder="e.g. 0241234567"
              className={`w-full px-4 py-2.5 rounded-lg text-sm transition-colors outline-none ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white placeholder-gray-600 focus:border-white/30"
                  : "bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-gray-300"
              }`}
            />
          </div>
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => setAddMemberModalOpen(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isDark
                  ? "bg-white/5 text-gray-400 hover:bg-white/10"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Cancel
            </button>
            <button
              onClick={handleAddMember}
              className="px-4 py-2 rounded-lg bg-white text-black hover:bg-gray-200 text-sm font-semibold transition-colors"
            >
              Add Member
            </button>
          </div>
        </div>
      </Modal>

      {/* Record Contribution Modal */}
      <Modal
        isOpen={contributionModalOpen}
        onClose={() => setContributionModalOpen(false)}
        title={`Record Contribution — ${selectedMember?.name}`}
      >
        <div className="space-y-4">
          <div>
            <label
              className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Amount (GHS)
            </label>
            <input
              type="number"
              value={contributionAmount}
              onChange={(e) => setContributionAmount(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
              className={`w-full px-4 py-2.5 rounded-lg text-sm transition-colors outline-none ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white placeholder-gray-600 focus:border-white/30"
                  : "bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-gray-300"
              }`}
            />
            {group && (
              <p
                className={`text-xs mt-1 ${isDark ? "text-gray-600" : "text-gray-400"}`}
              >
                Standard contribution: GHS {group.contributionAmount}
              </p>
            )}
          </div>
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => setContributionModalOpen(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isDark
                  ? "bg-white/5 text-gray-400 hover:bg-white/10"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Cancel
            </button>
            <button
              onClick={handleContribution}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
            >
              Record Contribution
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
