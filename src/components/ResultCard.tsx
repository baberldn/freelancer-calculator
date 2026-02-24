"use client";

interface ResultCardProps {
  label: string;
  value: string;
  description?: string;
  highlight?: boolean;
  color?: "violet" | "cyan" | "green" | "orange";
}

const colorMap = {
  violet: "from-violet-500/20 to-violet-600/5 border-violet-500/30",
  cyan: "from-cyan-500/20 to-cyan-600/5 border-cyan-500/30",
  green: "from-green-500/20 to-green-600/5 border-green-500/30",
  orange: "from-orange-500/20 to-orange-600/5 border-orange-500/30",
};

const textColorMap = {
  violet: "text-violet-300",
  cyan: "text-cyan-300",
  green: "text-green-300",
  orange: "text-orange-300",
};

export default function ResultCard({ label, value, description, highlight, color = "violet" }: ResultCardProps) {
  return (
    <div
      className={`rounded-2xl p-5 border bg-gradient-to-br transition-all duration-300 ${
        highlight
          ? `${colorMap[color]} shadow-lg`
          : "from-white/5 to-transparent border-white/10"
      }`}
    >
      <p className="text-sm text-white/50 mb-1">{label}</p>
      <p className={`text-2xl font-bold ${highlight ? textColorMap[color] : "text-white"}`}>
        {value}
      </p>
      {description && <p className="text-xs text-white/40 mt-1.5">{description}</p>}
    </div>
  );
}
