import { useTheme } from "../../context/ThemeContext";
import { useGroups } from "../../hooks/useQueries";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ContributionsChart() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { data: groups } = useGroups();

  const chartData = (groups || []).map((g) => ({
    name: g.name.split(" ")[0],
    total: g.totalContributed,
  }));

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
          Contributions by Group
        </h3>
      </div>
      <div className="p-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis
              dataKey="name"
              tick={{ fill: isDark ? "#888" : "#888", fontSize: 12 }}
              axisLine={{ stroke: isDark ? "#333" : "#e5e5e5" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: isDark ? "#888" : "#888", fontSize: 12 }}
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
                "Total",
              ]}
            />
            <Bar
              dataKey="total"
              fill={isDark ? "#ffffff" : "#000000"}
              radius={[4, 4, 0, 0]}
              maxBarSize={48}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
