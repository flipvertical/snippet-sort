export const BLOCK_COLORS: Record<string, { bg: string; border: string; badge: string }> = {
  question:    { bg: "#ffadad", border: "#e88a8a", badge: "#ff9494" },
  evidence:    { bg: "#fdffb6", border: "#d4d68a", badge: "#f0f29a" },
  technique:   { bg: "#caffbf", border: "#a0d696", badge: "#b0f0a0" },
  explanation: { bg: "#9bf6ff", border: "#78c8d4", badge: "#80e0ee" },
  point:       { bg: "#ffd6a5", border: "#d4ad82", badge: "#ffca8a" },
  relevance:   { bg: "#ffc6ff", border: "#d4a0d4", badge: "#ffb0ff" },
  other:       { bg: "#e5e7eb", border: "#9ca3af", badge: "#d1d5db" },
};

export function getBlockColor(type: string) {
  return BLOCK_COLORS[type.toLowerCase()] || BLOCK_COLORS.other;
}
