import type { ReactNode } from "react";
import { useTheme } from "../../context/ThemeContext";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={`
        rounded-xl p-6 transition-colors duration-300
        ${isDark ? "bg-[#111111] border border-white/10 shadow-lg" : "bg-white border border-gray-200 shadow-sm"}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, className = "" }: CardProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <h3
      className={`text-sm font-semibold tracking-tight uppercase ${isDark ? "text-gray-400" : "text-gray-500"} ${className}`}
    >
      {children}
    </h3>
  );
}

export function CardValue({ children, className = "" }: CardProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <div
      className={`text-2xl font-bold mt-1 ${isDark ? "text-white" : "text-gray-900"} ${className}`}
    >
      {children}
    </div>
  );
}
