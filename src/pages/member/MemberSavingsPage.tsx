import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useMemberAuth } from "../../context/MemberAuthContext";
import { useToast } from "../../context/ToastContext";
import {
  useMemberSavings,
  useCreateSavingsGoal,
  useDepositToSavings,
  useWithdrawFromSavings,
} from "../../hooks/useQueries";
import {
  PiggyBank,
  Plus,
  Target,
  Calendar,
  Lock,
  Unlock,
  AlertCircle,
} from "lucide-react";
import { Skeleton } from "../../components/ui/Skeleton";
import Modal from "../../components/ui/Modal";

export default function MemberSavingsPage() {
  const { theme } = useTheme();
  const { member } = useMemberAuth();
  const { addToast } = useToast();
  const isDark = theme === "dark";

  const { data: goals, isLoading, refetch } = useMemberSavings();
  const createGoal = useCreateSavingsGoal();
  const deposit = useDepositToSavings();
  const withdraw = useWithdrawFromSavings();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<number | null>(null);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [depositAmount, setDepositAmount] = useState("");
  const [depositing, setDepositing] = useState(false);
  const [withdrawing, setWithdrawing] = useState(false);

  const [newGoal, setNewGoal] = useState({
    name: "",
    target_amount: "",
    duration_days: 180,
    frequency: "weekly" as "daily" | "weekly" | "monthly",
    mode: "loose" as "strict" | "loose",
  });

  const handleCreateGoal = async () => {
    const target = parseFloat(newGoal.target_amount);
    if (isNaN(target) || target <= 0) {
      addToast("error", "Please enter a valid target amount");
      return;
    }

    if (!newGoal.name.trim()) {
      addToast("error", "Please enter a goal name");
      return;
    }

    try {
      await createGoal.mutateAsync({
        name: newGoal.name,
        target_amount: target,
        duration_days: newGoal.duration_days,
        frequency: newGoal.frequency,
        mode: newGoal.mode,
      });

      addToast("success", "Savings goal created successfully!");
      setShowCreateModal(false);
      setNewGoal({
        name: "",
        target_amount: "",
        duration_days: 180,
        frequency: "weekly",
        mode: "loose",
      });
      refetch();
    } catch (error) {
      addToast("error", "Failed to create savings goal");
    }
  };

  const handleDeposit = async () => {
    const amount = parseFloat(depositAmount);
    if (isNaN(amount) || amount <= 0) {
      addToast("error", "Please enter a valid amount");
      return;
    }

    if (!selectedGoal) return;

    setDepositing(true);
    try {
      await deposit.mutateAsync({ goalId: selectedGoal, amount });
      addToast("success", `Deposit of GHS ${amount.toFixed(2)} successful!`);
      setShowDepositModal(false);
      setDepositAmount("");
      setSelectedGoal(null);
      refetch();
    } catch (error) {
      addToast("error", "Deposit failed. Please try again.");
    } finally {
      setDepositing(false);
    }
  };

  const handleWithdraw = async (goalId: number) => {
    setWithdrawing(true);
    try {
      const result = await withdraw.mutateAsync(goalId);
      addToast("success", result.message);
      refetch();
    } catch (error) {
      addToast("error", "Withdrawal failed. Please try again.");
    } finally {
      setWithdrawing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  const totalSaved =
    goals?.reduce((sum, g) => sum + (g.current_amount || 0), 0) || 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Savings Goals
          </h1>
          <p
            className={`text-sm mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}
          >
            Reach your financial targets with automated savings
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-black hover:bg-gray-200 text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Goal
        </button>
      </div>

      {/* Summary Card */}
      <div
        className={`rounded-xl p-6 ${isDark ? "bg-gradient-to-r from-[#111111] to-[#1a1a1a] border border-white/10" : "bg-gradient-to-r from-white to-gray-50 border border-gray-200"}`}
      >
        <div className="flex items-center justify-between">
          <div>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Total Savings
            </p>
            <p
              className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              GHS {totalSaved.toLocaleString()}
            </p>
          </div>
          <div
            className={`p-3 rounded-full ${isDark ? "bg-white/10" : "bg-gray-100"}`}
          >
            <PiggyBank
              className={`w-8 h-8 ${isDark ? "text-white" : "text-gray-700"}`}
            />
          </div>
        </div>
      </div>

      {/* Goals List */}
      <div className="space-y-4">
        {goals?.map((goal) => {
          const progress = (goal.current_amount / goal.target_amount) * 100;
          const daysRemaining = goal.days_remaining;

          return (
            <div
              key={goal.id}
              className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3
                    className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
                  >
                    {goal.name}
                  </h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span
                      className={`text-xs flex items-center gap-1 ${isDark ? "text-gray-500" : "text-gray-400"}`}
                    >
                      {goal.mode === "strict" ? (
                        <Lock className="w-3 h-3" />
                      ) : (
                        <Unlock className="w-3 h-3" />
                      )}
                      {goal.mode === "strict" ? "Strict Mode" : "Flexible Mode"}
                    </span>
                    <span
                      className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
                    >
                      {goal.frequency} deposits
                    </span>
                    {goal.status === "withdrawn" && (
                      <span className="text-xs text-red-400">Withdrawn</span>
                    )}
                    {goal.status === "completed" && (
                      <span className="text-xs text-green-400">Completed!</span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                  >
                    GHS {goal.current_amount.toLocaleString()}
                  </p>
                  <p
                    className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
                  >
                    of GHS {goal.target_amount.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div
                  className={`h-2 rounded-full ${isDark ? "bg-white/10" : "bg-gray-200"}`}
                >
                  <div
                    className="h-2 rounded-full bg-white transition-all duration-500"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>
                <p
                  className={`text-xs mt-1 text-right ${isDark ? "text-gray-500" : "text-gray-400"}`}
                >
                  {progress.toFixed(1)}% complete
                </p>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div
                  className={`p-3 rounded-lg ${isDark ? "bg-white/5" : "bg-gray-50"}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Target
                      className={`w-4 h-4 ${isDark ? "text-gray-400" : "text-gray-500"}`}
                    />
                    <span
                      className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}
                    >
                      Suggested Deposit
                    </span>
                  </div>
                  <p
                    className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
                  >
                    GHS {goal.suggested_deposit.toFixed(2)} / {goal.frequency}
                  </p>
                </div>
                <div
                  className={`p-3 rounded-lg ${isDark ? "bg-white/5" : "bg-gray-50"}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar
                      className={`w-4 h-4 ${isDark ? "text-gray-400" : "text-gray-500"}`}
                    />
                    <span
                      className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}
                    >
                      Time Left
                    </span>
                  </div>
                  <p
                    className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
                  >
                    {daysRemaining > 0 ? `${daysRemaining} days` : "Complete"}
                  </p>
                </div>
              </div>

              {/* Actions */}
              {goal.status !== "withdrawn" && goal.status !== "completed" && (
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setSelectedGoal(goal.id);
                      setShowDepositModal(true);
                    }}
                    className="flex-1 py-2 rounded-lg bg-white text-black hover:bg-gray-200 text-sm font-medium transition-colors"
                  >
                    Add Money
                  </button>
                  {goal.mode === "loose" && (
                    <button
                      onClick={() => handleWithdraw(goal.id)}
                      disabled={withdrawing}
                      className="py-2 px-4 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 text-sm font-medium transition-colors disabled:opacity-50"
                    >
                      Withdraw
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {(!goals || goals.length === 0) && (
          <div
            className={`text-center py-12 ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            <PiggyBank className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No savings goals yet</p>
            <p className="text-sm">Create your first goal to start saving</p>
          </div>
        )}
      </div>

      {/* Create Goal Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create Savings Goal"
      >
        <div className="space-y-4">
          <div>
            <label
              className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Goal Name
            </label>
            <input
              type="text"
              value={newGoal.name}
              onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
              placeholder="e.g., School Fees, New Car"
              className={`w-full px-4 py-2 rounded-lg text-sm outline-none ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white"
                  : "bg-gray-50 border border-gray-200 text-gray-900"
              }`}
            />
          </div>
          <div>
            <label
              className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Target Amount (GHS)
            </label>
            <input
              type="number"
              value={newGoal.target_amount}
              onChange={(e) =>
                setNewGoal({ ...newGoal, target_amount: e.target.value })
              }
              placeholder="e.g., 10000"
              className={`w-full px-4 py-2 rounded-lg text-sm outline-none ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white"
                  : "bg-gray-50 border border-gray-200 text-gray-900"
              }`}
            />
          </div>
          <div>
            <label
              className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Duration (days)
            </label>
            <select
              value={newGoal.duration_days}
              onChange={(e) =>
                setNewGoal({
                  ...newGoal,
                  duration_days: parseInt(e.target.value),
                })
              }
              className={`w-full px-4 py-2 rounded-lg text-sm outline-none ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white"
                  : "bg-gray-50 border border-gray-200 text-gray-900"
              }`}
            >
              <option value={90}>3 months (90 days)</option>
              <option value={180}>6 months (180 days)</option>
              <option value={365}>1 year (365 days)</option>
              <option value={730}>2 years (730 days)</option>
            </select>
          </div>
          <div>
            <label
              className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Deposit Frequency
            </label>
            <div className="flex gap-2">
              {(["daily", "weekly", "monthly"] as const).map((freq) => (
                <button
                  key={freq}
                  onClick={() => setNewGoal({ ...newGoal, frequency: freq })}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                    newGoal.frequency === freq
                      ? "bg-white text-black"
                      : isDark
                        ? "bg-white/5 text-gray-400 hover:bg-white/10"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {freq}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label
              className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Mode
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setNewGoal({ ...newGoal, mode: "loose" })}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                  newGoal.mode === "loose"
                    ? "bg-white text-black"
                    : isDark
                      ? "bg-white/5 text-gray-400 hover:bg-white/10"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Flexible
              </button>
              <button
                onClick={() => setNewGoal({ ...newGoal, mode: "strict" })}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                  newGoal.mode === "strict"
                    ? "bg-white text-black"
                    : isDark
                      ? "bg-white/5 text-gray-400 hover:bg-white/10"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Strict
              </button>
            </div>
            {newGoal.mode === "strict" && (
              <p
                className={`text-xs mt-2 flex items-center gap-1 ${isDark ? "text-yellow-400" : "text-yellow-600"}`}
              >
                <AlertCircle className="w-3 h-3" />
                Cannot withdraw until target date is reached
              </p>
            )}
          </div>
          <div className="flex gap-3 justify-end pt-4">
            <button
              onClick={() => setShowCreateModal(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isDark
                  ? "bg-white/5 text-gray-400 hover:bg-white/10"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Cancel
            </button>
            <button
              onClick={handleCreateGoal}
              disabled={createGoal.isPending}
              className="px-4 py-2 rounded-lg bg-white text-black hover:bg-gray-200 text-sm font-semibold transition-colors disabled:opacity-50"
            >
              {createGoal.isPending ? "Creating..." : "Create Goal"}
            </button>
          </div>
        </div>
      </Modal>

      {/* Deposit Modal */}
      <Modal
        isOpen={showDepositModal}
        onClose={() => {
          setShowDepositModal(false);
          setSelectedGoal(null);
          setDepositAmount("");
        }}
        title="Add Money to Savings"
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
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              placeholder="Enter amount"
              className={`w-full px-4 py-2 rounded-lg text-sm outline-none ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white"
                  : "bg-gray-50 border border-gray-200 text-gray-900"
              }`}
            />
          </div>
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => {
                setShowDepositModal(false);
                setSelectedGoal(null);
                setDepositAmount("");
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isDark
                  ? "bg-white/5 text-gray-400 hover:bg-white/10"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Cancel
            </button>
            <button
              onClick={handleDeposit}
              disabled={depositing}
              className="px-4 py-2 rounded-lg bg-white text-black hover:bg-gray-200 text-sm font-semibold transition-colors disabled:opacity-50"
            >
              {depositing ? "Processing..." : "Confirm Deposit"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
