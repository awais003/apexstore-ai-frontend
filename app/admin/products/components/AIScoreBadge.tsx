import { Sparkles } from "lucide-react";

interface AIScoreProps {
  score: number;
}

export default function AIScoreBadge({ score }: AIScoreProps) {
  // Determine color based on score strength
  const getColor = (s: number) => {
    if (s >= 0.8) return "text-blue-600 bg-blue-50";
    if (s >= 0.5) return "text-orange-600 bg-orange-50";
    return "text-red-600 bg-red-50";
  };

  return (
    <div
      className={`flex items-center gap-2 px-2 py-1 rounded-md w-fit ${getColor(score)}`}
    >
      <Sparkles size={14} />
      <span className="text-xs font-bold">{score}%</span>
      <div className="w-12 h-1 bg-gray-200 rounded-full overflow-hidden hidden md:block">
        <div
          className="bg-current h-full transition-all duration-500"
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}
