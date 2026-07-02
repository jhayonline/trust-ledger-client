import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useMemberGroups } from "../../hooks/useQueries";
import { Users, Calendar, DollarSign } from "lucide-react";
import { Skeleton } from "../../components/ui/Skeleton";

export default function MemberGroupsPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { data: groups, isLoading } = useMemberGroups();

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

  if (!groups || groups.length === 0) {
    return (
      <div className="text-center py-12">
        <p className={`text-gray-500`}>You haven't joined any groups yet.</p>
        <p className={`text-sm text-gray-400 mt-2`}>
          Ask your group admin for a group code to join.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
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
    </div>
  );
}
