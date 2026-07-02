import React from "react";

interface StatusBadgeProps {
  status: "completed" | "pending" | "failed" | "processing";
  children?: React.ReactNode;
}

export function StatusBadge({ status, children }: StatusBadgeProps) {
  const getStyles = () => {
    switch (status) {
      case "completed":
        return {
          bg: "var(--status-success-bg)",
          text: "var(--status-success)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        };
      case "pending":
      case "processing":
        return {
          bg: "var(--status-pending-bg)",
          text: "var(--status-pending)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        };
      case "failed":
        return {
          bg: "var(--status-failed-bg)",
          text: "var(--status-failed)",
          border: "1px solid rgba(239, 68, 68, 0.2)",
        };
      default:
        return {
          bg: "var(--status-info)",
          text: "var(--text-primary)",
          border: "none",
        };
    }
  };

  const styles = getStyles();

  return (
    <span
      className="inline-flex items-center rounded-md px-2 py-1 text-xs font-medium"
      style={{
        backgroundColor: styles.bg,
        color: styles.text,
        border: styles.border,
      }}
    >
      {children || status}
    </span>
  );
}
