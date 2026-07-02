import { useTheme } from "../../context/ThemeContext";
import { useTransactions } from "../../hooks/useQueries";
import { StatusBadge } from "../ui/StatusBadge";
import { CardSkeleton } from "../ui/Skeleton";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function RecentTransactions() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { data, isLoading } = useTransactions({ limit: 10 });

  if (isLoading) return <CardSkeleton />;

  const txns = data?.data || [];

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
          Recent Transactions
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className={isDark ? "text-gray-500" : "text-gray-400"}>
              <th className="text-left px-6 py-3 font-medium">Date</th>
              <th className="text-left px-6 py-3 font-medium">Member</th>
              <th className="text-left px-6 py-3 font-medium">Group</th>
              <th className="text-right px-6 py-3 font-medium">Amount</th>
              <th className="text-center px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {txns.map((txn) => (
              <tr
                key={txn.id}
                className={`border-t ${isDark ? "border-white/5 hover:bg-white/[0.02]" : "border-gray-100 hover:bg-gray-50"} transition-colors`}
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
                  className={`px-6 py-3 ${isDark ? "text-gray-300" : "text-gray-600"}`}
                >
                  {txn.groupName}
                </td>
                <td className="px-6 py-3 text-right">
                  <span className="inline-flex items-center gap-1">
                    {txn.type === "contribution" ? (
                      <ArrowDownRight className="w-3 h-3 text-white" />
                    ) : (
                      <ArrowUpRight className="w-3 h-3 text-gray-400" />
                    )}
                    <span className={isDark ? "text-white" : "text-gray-900"}>
                      GHS {txn.amount.toFixed(2)}
                    </span>
                  </span>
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
  );
}
