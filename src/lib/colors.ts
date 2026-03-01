export const BLOCK_COLORS: Record<string, { bg: string; border: string; badge: string }> = {
  question:    { bg: "bg-purple-100", border: "border-purple-400", badge: "bg-purple-300" },
  point:       { bg: "bg-blue-100",   border: "border-blue-400",   badge: "bg-blue-300" },
  evidence:    { bg: "bg-amber-100",  border: "border-amber-400",  badge: "bg-amber-300" },
  technique:   { bg: "bg-green-100",  border: "border-green-400",  badge: "bg-green-300" },
  explanation: { bg: "bg-rose-100",   border: "border-rose-400",   badge: "bg-rose-300" },
  relevance:   { bg: "bg-teal-100",   border: "border-teal-400",   badge: "bg-teal-300" },
  other:       { bg: "bg-gray-100",   border: "border-gray-400",   badge: "bg-gray-300" },
};

export function getBlockColor(type: string) {
  return BLOCK_COLORS[type.toLowerCase()] || BLOCK_COLORS.other;
}
