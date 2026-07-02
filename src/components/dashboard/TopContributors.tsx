import { useTheme } from "../../context/ThemeContext";
import { useGroups, useGroupMembers } from "../../hooks/useQueries";
import { useMemo } from "react";

export default function TopContributors() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { data: groups } = useGroups();

  const firstGroup = groups?.[0];
  const { data: members } = useGroupMembers(firstGroup?.id || "");

  const topMembers = useMemo(() => {
    if (!members) return [];
    return [...members]
      .sort((a, b) => b.totalContributed - a.totalContributed)
      .slice(0, 5);
  }, [members]);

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
          Top Contributors
        </h3>
      </div>
      <div className="p-6 space-y-3">
        {topMembers.map((member, i) => (
          <div key={member.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  i === 0
                    ? "bg-white/20 text-white"
                    : i === 1
                      ? "bg-yellow-500/20 text-yellow-400"
                      : i === 2
                        ? "bg-orange-500/20 text-orange-400"
                        : isDark
                          ? "bg-white/5 text-gray-500"
                          : "bg-gray-100 text-gray-500"
                }`}
              >
                {i + 1}
              </span>
              <span
                className={`text-sm ${isDark ? "text-white" : "text-gray-900"}`}
              >
                {member.name}
              </span>
            </div>
            <span
              className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              GHS {member.totalContributed.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
