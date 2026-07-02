import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon?: React.ReactNode;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  changeType = "neutral",
  icon,
}) => {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon && <div className="text-secondary">{icon}</div>}
          <h3 className="text-sm font-medium text-secondary">{title}</h3>
        </div>
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-semibold text-primary">{value}</span>
        {change && (
          <div className="flex items-center gap-0.5 text-xs text-muted">
            {changeType === "up" && <TrendingUp className="h-3 w-3" />}
            {changeType === "down" && <TrendingDown className="h-3 w-3" />}
            <span>{change}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;
