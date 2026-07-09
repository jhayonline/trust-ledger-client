import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useMemberGroups, useJoinMemberGroup } from "../../hooks/useQueries";
import { useToast } from "../../context/ToastContext";
import { Users, Calendar, DollarSign, Plus } from "lucide-react";
import { Skeleton } from "../../components/ui/Skeleton";
import Modal from "../../components/ui/Modal";

export default function MemberGroupsPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { data: groups, isLoading, refetch } = useMemberGroups();
  const joinGroup = useJoinMemberGroup();
  const { addToast } = useToast();

  const [showJoinModal, setShowJoinModal] = useState(false);
  const [groupCode, setGroupCode] = useState("");
  const [joining, setJoining] = useState(false);

  const handleJoinGroup = async () => {
    if (!groupCode.trim()) {
      addToast("error", "Please enter a group code");
      return;
    }

    setJoining(true);
    try {
      const result = await joinGroup.mutateAsync(
        groupCode.trim().toUpperCase(),
      );
      addToast("success", result.message);
      setShowJoinModal(false);
      setGroupCode("");
      refetch();
    } catch (error: any) {
      addToast("error", error.message || "Failed to join group");
    } finally {
      setJoining(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-48 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}
          >
            My Groups
          </h1>
          <p
            className={`text-sm mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}
          >
            Groups you are a member of
          </p>
        </div>
        <button
          onClick={() => setShowJoinModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-black hover:bg-gray-200 text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Join Group
        </button>
      </div>

      {!groups || groups.length === 0 ? (
        <div
          className={`text-center py-12 ${isDark ? "text-gray-500" : "text-gray-400"}`}
        >
          <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>You haven't joined any groups yet.</p>
          <p className="text-sm mt-2">
            Ask your group admin for a group code to join.
          </p>
          <button
            onClick={() => setShowJoinModal(true)}
            className="mt-4 px-4 py-2 rounded-lg bg-white text-black hover:bg-gray-200 text-sm font-medium transition-colors"
          >
            Join a Group
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {groups.map((group) => (
            <Link
              key={group.id}
              to={`/member/groups/${group.id}`}
              className={`block rounded-xl p-6 transition-all ${
                isDark
                  ? "bg-[#111111] border border-white/10 hover:border-white/20"
                  : "bg-white border border-gray-200 hover:border-gray-300 shadow-sm"
              }`}
            >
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
                    {group.member_count} members
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign
                    className={`w-4 h-4 ${isDark ? "text-gray-500" : "text-gray-400"}`}
                  />
                  <span
                    className={`text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}
                  >
                    GHS {group.total_contributed.toLocaleString()} total saved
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
                    {new Date(group.next_payout_date).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div
                className={`mt-4 pt-3 border-t ${isDark ? "border-white/10" : "border-gray-100"}`}
              >
                <span
                  className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
                >
                  Your turn position: {group.my_turn || "Not in rotation"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Join Group Modal */}
      <Modal
        isOpen={showJoinModal}
        onClose={() => {
          setShowJoinModal(false);
          setGroupCode("");
        }}
        title="Join a Group"
      >
        <div className="space-y-4">
          <div>
            <label
              className={`block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Group Code
            </label>
            <input
              type="text"
              value={groupCode}
              onChange={(e) => setGroupCode(e.target.value)}
              placeholder="e.g., MKL, AOS, TEST"
              className={`w-full px-4 py-2.5 rounded-lg text-sm outline-none ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white placeholder-gray-600 focus:border-white/30"
                  : "bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-gray-300"
              }`}
            />
            <p
              className={`text-xs mt-1.5 ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Ask your group admin for the group code
            </p>
          </div>
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => {
                setShowJoinModal(false);
                setGroupCode("");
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
              onClick={handleJoinGroup}
              disabled={joining || !groupCode.trim()}
              className="px-4 py-2 rounded-lg bg-white text-black hover:bg-gray-200 text-sm font-semibold transition-colors disabled:opacity-50"
            >
              {joining ? "Joining..." : "Join Group"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
