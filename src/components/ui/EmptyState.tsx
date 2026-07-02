import { useTheme } from "../../context/ThemeContext";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  message: string;
}

export function EmptyState({ message }: EmptyStateProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Inbox
        className={`w-12 h-12 mb-3 ${isDark ? "text-gray-600" : "text-gray-300"}`}
      />
      <p className={`text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}>
        {message}
      </p>
    </div>
  );
}
