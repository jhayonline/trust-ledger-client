import { useTheme } from "../../context/ThemeContext";
import { useGroups } from "../../hooks/useQueries";
import { Link } from "react-router-dom";
import { Users, Calendar } from "lucide-react";

export default function ActiveGroups() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { data: groups, isLoading } = useGroups();

  if (isLoading) {
    return (
      <div
        className={`rounded-xl p-6 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200"}`}
      >
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`animate-pulse rounded-lg h-16 ${isDark ? "bg-white/5" : "bg-gray-100"}`}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl overflow-hidden transition-colors duration-300 ${
        isDark
          ? "bg-[#111111] border border-white/10"
          : "bg-white border border-gray-200 shadow-sm"
      }`}
    >
      <div
        className={`px-6 py-4 border-b ${isDark ? "border-white/10" : "border-gray-200"}`}
      >
        <h3
          className={`text-sm font-semibold tracking-tight uppercase ${isDark ? "text-gray-400" : "text-gray-500"}`}
        >
          Active Groups
        </h3>
      </div>
      <div className="divide-y divide-white/5">
        {groups?.map((group) => (
          <Link
            key={group.id}
            to={`/groups/${group.id}`}
            className={`block px-6 py-4 transition-colors ${
              isDark ? "hover:bg-white/[0.03]" : "hover:bg-gray-50"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p
                  className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  {group.name}
                </p>
                <div className="flex items-center gap-4 mt-1">
                  <span
                    className={`flex items-center gap-1 text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
                  >
                    <Users className="w-3 h-3" />
                    {group.memberCount} members
                  </span>
                  <span
                    className={`flex items-center gap-1 text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}
                  >
                    <Calendar className="w-3 h-3" />
                    Payout:{" "}
                    {new Date(group.nextPayoutDate).toLocaleDateString(
                      "en-GB",
                      { day: "2-digit", month: "short" },
                    )}
                  </span>
                </div>
              </div>
              <span
                className={`text-sm font-semibold ${isDark ? "text-emerald-400" : "text-emerald-600"}`}
              >
                GHS {group.totalContributed.toLocaleString()}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
