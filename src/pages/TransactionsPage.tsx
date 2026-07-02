import { useState, useMemo, useCallback } from "react";
import { useTheme } from "../context/ThemeContext";
import { useTransactions } from "../hooks/useQueries";
import { StatusBadge } from "../components/ui/StatusBadge";
import { ArrowUpRight, ArrowDownRight, Search, Download } from "lucide-react";
import { EmptyState } from "../components/ui/EmptyState";

const PAGE_SIZES = [10, 25, 50];
const TYPE_FILTERS = [
  { value: "all", label: "All" },
  { value: "contribution", label: "Contributions Only" },
  { value: "payout", label: "Payouts Only" },
];
const DATE_RANGES = [
  { value: "all", label: "All time" },
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
  { value: "cycle", label: "This cycle" },
];

export default function TransactionsPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [groupBy, setGroupBy] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [dateRange, setDateRange] = useState("all");

  const { data, isLoading } = useTransactions({
    page,
    limit: pageSize,
    groupId: groupBy || undefined,
    type: typeFilter !== "all" ? typeFilter : undefined,
  });

  const allTransactions = data?.data || [];

  const filteredData = useMemo(() => {
    let filtered = [...allTransactions];

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.memberName.toLowerCase().includes(q) ||
          t.groupName.toLowerCase().includes(q),
      );
    }

    if (dateRange !== "all") {
      const now = new Date();
      let cutoff: Date;
      if (dateRange === "7") {
        cutoff = new Date(now);
        cutoff.setDate(cutoff.getDate() - 7);
      } else if (dateRange === "30") {
        cutoff = new Date(now);
        cutoff.setDate(cutoff.getDate() - 30);
      } else {
        cutoff = new Date(now);
        cutoff.setDate(cutoff.getDate() - 30);
      }
      filtered = filtered.filter((t) => new Date(t.date) >= cutoff);
    }

    return filtered;
  }, [allTransactions, search, dateRange]);

  const totals = useMemo(() => {
    const contributions = filteredData
      .filter((t) => t.type === "contribution" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0);
    const payouts = filteredData
      .filter((t) => t.type === "payout" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0);
    return { contributions, payouts, net: contributions - payouts };
  }, [filteredData]);

  const totalPages = Math.ceil((data?.total || 0) / pageSize);

  const handleExport = useCallback(() => {
    const headers = ["Date,Member,Group,Type,Amount,Status"];
    const rows = filteredData.map(
      (t) =>
        `${new Date(t.date).toLocaleDateString()},${t.memberName},${t.groupName},${t.type},${t.amount.toFixed(2)},${t.status}`,
    );
    const csv = [...headers, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `trustledger-transactions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [filteredData]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className={`text-2xl font-bold tracking-tight ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Transactions
          </h1>
          <p
            className={`text-sm mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}
          >
            Full transaction history
          </p>
        </div>
        <button
          onClick={handleExport}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            isDark
              ? "bg-white/5 text-gray-400 hover:bg-white/10"
              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          <Download className="w-3.5 h-3.5" />
          Export CSV
        </button>
      </div>

      {/* Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div
          className={`rounded-xl p-4 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <p
            className={`text-xs uppercase font-medium ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            Total Contributions
          </p>
          <p
            className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            GHS{" "}
            {totals.contributions.toLocaleString(undefined, {
              maximumFractionDigits: 0,
            })}
          </p>
        </div>
        <div
          className={`rounded-xl p-4 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <p
            className={`text-xs uppercase font-medium ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            Total Payouts
          </p>
          <p
            className={`text-lg font-bold ${isDark ? "text-gray-300" : "text-gray-700"}`}
          >
            GHS{" "}
            {totals.payouts.toLocaleString(undefined, {
              maximumFractionDigits: 0,
            })}
          </p>
        </div>
        <div
          className={`rounded-xl p-4 ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
        >
          <p
            className={`text-xs uppercase font-medium ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            Net Flow
          </p>
          <p
            className={`text-lg font-bold ${totals.net >= 0 ? (isDark ? "text-white" : "text-gray-900") : isDark ? "text-red-400" : "text-red-600"}`}
          >
            GHS{" "}
            {totals.net.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
        </div>
      </div>

      <div
        className={`rounded-xl ${isDark ? "bg-[#111111] border border-white/10" : "bg-white border border-gray-200 shadow-sm"}`}
      >
        <div
          className={`px-6 py-4 border-b ${isDark ? "border-white/10" : "border-gray-200"} space-y-3`}
        >
          {/* Type filter chips */}
          <div className="flex flex-wrap gap-2">
            {TYPE_FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => {
                  setTypeFilter(f.value);
                  setPage(1);
                }}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  typeFilter === f.value
                    ? isDark
                      ? "bg-white/10 text-white"
                      : "bg-gray-900 text-white"
                    : isDark
                      ? "bg-white/5 text-gray-500 hover:bg-white/10"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? "text-gray-600" : "text-gray-400"}`}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by member or group..."
                className={`w-full pl-9 pr-4 py-2 rounded-lg text-sm outline-none transition-colors ${
                  isDark
                    ? "bg-[#1a1a1a] border border-white/10 text-white placeholder-gray-600 focus:border-white/20"
                    : "bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-gray-300"
                }`}
              />
            </div>
            <select
              value={groupBy}
              onChange={(e) => {
                setGroupBy(e.target.value);
                setPage(1);
              }}
              className={`px-4 py-2 rounded-lg text-sm outline-none transition-colors ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white"
                  : "bg-gray-50 border border-gray-200 text-gray-900"
              }`}
            >
              <option value="">All Groups</option>
              <option value="g1">Makola Traders</option>
              <option value="g2">Abossey Okai Spare Parts</option>
              <option value="g3">Circle Taxi Drivers</option>
            </select>
            <select
              value={dateRange}
              onChange={(e) => {
                setDateRange(e.target.value);
                setPage(1);
              }}
              className={`px-4 py-2 rounded-lg text-sm outline-none transition-colors ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white"
                  : "bg-gray-50 border border-gray-200 text-gray-900"
              }`}
            >
              {DATE_RANGES.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              className={`px-4 py-2 rounded-lg text-sm outline-none transition-colors ${
                isDark
                  ? "bg-[#1a1a1a] border border-white/10 text-white"
                  : "bg-gray-50 border border-gray-200 text-gray-900"
              }`}
            >
              {PAGE_SIZES.map((s) => (
                <option key={s} value={s}>
                  {s} per page
                </option>
              ))}
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`h-10 rounded animate-pulse ${isDark ? "bg-white/5" : "bg-gray-100"}`}
              />
            ))}
          </div>
        ) : !filteredData.length ? (
          <EmptyState message="No transactions found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className={isDark ? "text-gray-500" : "text-gray-400"}>
                  <th className="text-left px-6 py-3 font-medium">Date</th>
                  <th className="text-left px-6 py-3 font-medium">Member</th>
                  <th className="text-left px-6 py-3 font-medium">Group</th>
                  <th className="text-left px-6 py-3 font-medium">Type</th>
                  <th className="text-right px-6 py-3 font-medium">Amount</th>
                  <th className="text-center px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((txn) => (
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
                        year: "numeric",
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
                    <td className="px-6 py-3">
                      <span className="inline-flex items-center gap-1">
                        {txn.type === "contribution" ? (
                          <>
                            <ArrowDownRight className="w-3 h-3 text-white" />
                            <span
                              className={
                                isDark ? "text-white" : "text-gray-900"
                              }
                            >
                              Contribution
                            </span>
                          </>
                        ) : (
                          <>
                            <ArrowUpRight className="w-3 h-3 text-gray-400" />
                            <span
                              className={
                                isDark ? "text-gray-400" : "text-gray-600"
                              }
                            >
                              Payout
                            </span>
                          </>
                        )}
                      </span>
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
        )}

        {totalPages > 1 && (
          <div
            className={`px-6 py-4 border-t ${isDark ? "border-white/10" : "border-gray-200"} flex items-center justify-between`}
          >
            <span
              className={`text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}
            >
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors disabled:opacity-30 ${
                  isDark
                    ? "bg-white/5 text-white hover:bg-white/10"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Previous
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors disabled:opacity-30 ${
                  isDark
                    ? "bg-white/5 text-white hover:bg-white/10"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
