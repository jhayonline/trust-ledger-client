interface TrustScoreBadgeProps {
  score: number;
  showLabel?: boolean;
}

export default function TrustScoreBadge({
  score,
  showLabel = false,
}: TrustScoreBadgeProps) {
  let bgColor = "";
  let textColor = "";
  let label = "";

  if (score >= 90) {
    bgColor = "bg-white/10";
    textColor = "text-white";
    label = "High Trust";
  } else if (score >= 70) {
    bgColor = "bg-gray-600/30";
    textColor = "text-gray-300";
    label = "Medium Trust";
  } else if (score >= 50) {
    bgColor = "bg-gray-700/30";
    textColor = "text-gray-400";
    label = "Low Trust";
  } else {
    bgColor = "bg-gray-800/50";
    textColor = "text-gray-500";
    label = "Poor Trust";
  }

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 ${bgColor}`}
    >
      <span className={`text-sm font-medium ${textColor}`}>{score}%</span>
      {showLabel && <span className="text-xs text-gray-400">{label}</span>}
    </div>
  );
}
